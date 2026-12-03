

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

        // Un client ne peut réserver que pour lui-même
        const customerId = req.user.role === 'CUSTOMER'
            ? Number(req.user.id)
            : Number(req.body.customerId);

        if (!Number.isInteger(customerId) || customerId <= 0) {
            return res.status(400).json({
                message: 'Identifiant client invalide'
            });
        }

        const customer = await prisma.customer.findUnique({
            where: { id: customerId }
        });

        if (!customer) {
            return res.status(404).json({
                message: 'Client introuvable'
            });
        }

        const vehicle = await prisma.vehicle.findUnique({
            where: { id: Number(vehicleId) }
        });

        if (!vehicle) {
            return res.status(404).json({
                message: 'Véhicule introuvable'
            });
        }

        // Vérifier les conflits de dates
        const conflict = await prisma.reservation.findFirst({
            where: {
                vehicleId: Number(vehicleId),
                status: {
                    in: ['PENDING', 'CONFIRMED']
                },
                dateDebut: { lt: end },
                dateFin: { gt: start }
            }
        });

        if (conflict) {
            return res.status(409).json({
                message: 'Ce véhicule est déjà réservé pendant cette période'
            });
        }

        const reservation = await prisma.reservation.create({
            data: {
                customerId,
                vehicleId: Number(vehicleId),
                dateDebut: start,
                dateFin: end,
                status: 'PENDING'
            },
            include: {
                customer: true,
                vehicle: true
            }
        });

        res.status(201).json({
            message: 'Réservation créée avec succès',
            reservation
        });

    } catch (error) {
        res.status(500).json({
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