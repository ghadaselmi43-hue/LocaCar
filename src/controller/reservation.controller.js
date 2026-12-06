import calculateTotalPrice from '../utils/priceCalculator.js';




// GET : Liste des réservations autorisées
export const getReservations = async (req, res) => {
    try {
        const { customerId, vehicleId } = req.query;

        const where = {};

        // Un client voit uniquement ses réservations
        if (req.user.role === 'CUSTOMER') {
            where.customerId = Number(req.user.id);
        } else if (!['ADMIN', 'AGENT'].includes(req.user.role)) {
            return res.status(403).json({
                message: 'Accès interdit'
            });
        }

        // Filtres
        if (customerId !== undefined) {
            if (!Number.isInteger(Number(customerId))) {
                return res.status(400).json({
                    message: 'customerId invalide'
                });
            }

            if (
                req.user.role === 'CUSTOMER' &&
                Number(customerId) !== Number(req.user.id)
            ) {
                return res.status(403).json({
                    message: 'Vous ne pouvez consulter que vos réservations'
                });
            }

            where.customerId = Number(customerId);
        }

        if (vehicleId !== undefined) {
            if (!Number.isInteger(Number(vehicleId))) {
                return res.status(400).json({
                    message: 'vehicleId invalide'
                });
            }

            where.vehicleId = Number(vehicleId);
        }

        const reservations = await prisma.reservation.findMany({
            where,
            include: {
                customer: true,
                vehicle: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json(reservations);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET : Détail d'une réservation
export const getReservationById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Identifiant invalide'
            });
        }

        const reservation = await prisma.reservation.findUnique({
            where: { id },
            include: {
                customer: true,
                vehicle: true
            }
        });

        if (!reservation) {
            return res.status(404).json({
                message: 'Réservation introuvable'
            });
        }

        if (
            req.user.role === 'CUSTOMER' &&
            reservation.customerId !== Number(req.user.id)
        ) {
            return res.status(403).json({
                message: 'Accès interdit à cette réservation'
            });
        }

        if (!['CUSTOMER', 'ADMIN', 'AGENT'].includes(req.user.role)) {
            return res.status(403).json({
                message: 'Accès interdit'
            });
        }

        res.json(reservation);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// POST : Créer une réservation
// POST : Créer une réservation
export const createReservation = async (req, res) => {
    try {
        const { vehicleId, dateDebut, dateFin } = req.body;

        if (!vehicleId || !dateDebut || !dateFin) {
            return res.status(400).json({
                message: 'Véhicule, date de début et date de fin obligatoires'
            });
        }

        const start = new Date(dateDebut);
        const end = new Date(dateFin);

        if (
            Number.isNaN(start.getTime()) ||
            Number.isNaN(end.getTime()) ||
            start >= end
        ) {
            return res.status(400).json({
                message: 'Les dates de réservation sont invalides'
            });
        }

        if (!['CUSTOMER', 'ADMIN', 'AGENT'].includes(req.user.role)) {
            return res.status(403).json({
                message: 'Accès interdit'
            });
        }

        const customerId = req.user.role === 'CUSTOMER'
            ? Number(req.user.id)
            : Number(req.body.customerId);

        const parsedVehicleId = Number(vehicleId);

        if (
            !Number.isInteger(customerId) || customerId <= 0 ||
            !Number.isInteger(parsedVehicleId) || parsedVehicleId <= 0
        ) {
            return res.status(400).json({
                message: 'Identifiants invalides'
            });
        }

        const reservation = await prisma.$transaction(
            async (tx) => {

                // 1. Vérifier le client
                const customer = await tx.customer.findUnique({
                    where: { id: customerId }
                });

                if (!customer) {
                    const error = new Error('Client introuvable');
                    error.status = 404;
                    throw error;
                }

                // 2. Vérifier le véhicule
                const vehicle = await tx.vehicle.findUnique({
                    where: { id: parsedVehicleId }
                });

                if (!vehicle) {
                    const error = new Error('Véhicule introuvable');
                    error.status = 404;
                    throw error;
                }

                // 3. Vérifier la disponibilité
                // Adapter "available" au nom réel du champ Prisma
                if (!vehicle.available) {
                    const error = new Error('Véhicule indisponible');
                    error.status = 409;
                    throw error;
                }

                // 4. Vérifier les chevauchements
                const conflict = await tx.reservation.findFirst({
                    where: {
                        vehicleId: parsedVehicleId,
                        status: {
                            in: ['PENDING', 'CONFIRMED']
                        },
                        dateDebut: { lt: end },
                        dateFin: { gt: start }
                    }
                });

                if (conflict) {
                    const error = new Error(
                        'Ce véhicule est déjà réservé pendant cette période'
                    );
                    error.status = 409;
                    throw error;
                }

                // 5. Calculer automatiquement le prix
                const { days, totalPrice } = calculateTotalPrice(
                    start,
                    end,
                    vehicle.dailyPrice
                );

                // 6. Créer la réservation
                return tx.reservation.create({
                    data: {
                        customerId,
                        vehicleId: parsedVehicleId,
                        dateDebut: start,
                        dateFin: end,
                        totalPrice,
                        status: 'PENDING'
                    },
                    include: {
                        customer: true,
                        vehicle: true
                    }
                });
            },
            {
                isolationLevel: 'Serializable'
            }
        );

        return res.status(201).json({
            message: 'Réservation créée avec succès',
            reservation
        });

    } catch (error) {

        if (error.code === 'P2034') {
            return res.status(409).json({
                message: 'Conflit de réservation, veuillez réessayer'
            });
        }

        return res.status(error.status || 500).json({
            message: error.message
        });
    }
};
// PATCH : Annuler une réservation
export const cancelReservation = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const reservation = await prisma.reservation.findUnique({
            where: { id }
        });

        if (!reservation) {
            return res.status(404).json({
                message: 'Réservation introuvable'
            });
        }

        const isOwner =
            req.user.role === 'CUSTOMER' &&
            reservation.customerId === Number(req.user.id);

        if (!isOwner && !['ADMIN', 'AGENT'].includes(req.user.role)) {
            return res.status(403).json({
                message: 'Annulation non autorisée'
            });
        }

        if (!['PENDING', 'CONFIRMED'].includes(reservation.status)) {
            return res.status(400).json({
                message: 'Cette réservation ne peut plus être annulée'
            });
        }

        const updated = await prisma.reservation.update({
            where: { id },
            data: { status: 'CANCELLED' }
        });

        res.json({
            message: 'Réservation annulée avec succès',
            reservation: updated
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// PATCH : Confirmer une réservation
export const confirmReservation = async (req, res) => {
    try {
        if (!['ADMIN', 'AGENT'].includes(req.user.role)) {
            return res.status(403).json({
                message: 'Seul un agent ou administrateur peut confirmer'
            });
        }

        const id = Number(req.params.id);

        const reservation = await prisma.reservation.findUnique({
            where: { id }
        });

        if (!reservation) {
            return res.status(404).json({
                message: 'Réservation introuvable'
            });
        }

        if (reservation.status !== 'PENDING') {
            return res.status(400).json({
                message: 'Seules les réservations en attente peuvent être confirmées'
            });
        }

        const updated = await prisma.reservation.update({
            where: { id },
            data: { status: 'CONFIRMED' }
        });

        res.json({
            message: 'Réservation confirmée avec succès',
            reservation: updated
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// PATCH : Terminer une réservation
export const completeReservation = async (req, res) => {
    try {
        if (!['ADMIN', 'AGENT'].includes(req.user.role)) {
            return res.status(403).json({
                message: 'Action réservée aux agents et administrateurs'
            });
        }

        const id = Number(req.params.id);

        const reservation = await prisma.reservation.findUnique({
            where: { id }
        });

        if (!reservation) {
            return res.status(404).json({
                message: 'Réservation introuvable'
            });
        }

        if (reservation.status !== 'CONFIRMED') {
            return res.status(400).json({
                message: 'Seules les réservations confirmées peuvent être terminées'
            });
        }

        const updated = await prisma.reservation.update({
            where: { id },
            data: { status: 'COMPLETED' }
        });

        res.json({
            message: 'Réservation terminée avec succès',
            reservation: updated
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};