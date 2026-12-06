import prisma from '../config/prisma.js';

// GET : Statistiques générales
export const getGeneralStatistics = async (req, res) => {
    try {

        // Nombre total de véhicules
        const totalVehicles = await prisma.vehicle.count();

        // Nombre de véhicules disponibles
        const availableVehicles = await prisma.vehicle.count({
            where: {
                available: true
            }
        });

        // Nombre total de clients
        const totalCustomers = await prisma.customer.count();

        // Nombre total de réservations
        const totalReservations = await prisma.reservation.count();

        // Nombre de réservations en cours
        const ongoingReservations = await prisma.reservation.count({
            where: {
                status: 'CONFIRMED'
            }
        });

        return res.status(200).json({
            message: 'Statistiques générales récupérées avec succès',
            statistics: {
                totalVehicles,
                availableVehicles,
                totalCustomers,
                totalReservations,
                ongoingReservations
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Erreur lors de la récupération des statistiques',
            error: error.message
        });
    }
};
// GET : Statistiques des réservations par année
export const getReservationStatistics = async (req, res) => {
    try {
        const year = Number(req.query.year);

        // Vérifier l'année
        if (!Number.isInteger(year) || year < 2000 || year > 2100) {
            return res.status(400).json({
                message: 'Année invalide'
            });
        }

        const startDate = new Date(Date.UTC(year, 0, 1));
        const endDate = new Date(Date.UTC(year + 1, 0, 1));

        // Filtrer les réservations de l'année
        const where = {
            dateDebut: {
                gte: startDate,
                lt: endDate
            }
        };

        // 1. Nombre total de réservations
        const totalReservations = await prisma.reservation.count({
            where
        });

        // 2. Chiffre d'affaires des réservations terminées
        const revenue = await prisma.reservation.aggregate({
            where: {
                ...where,
                status: 'COMPLETED'
            },
            _sum: {
                totalPrice: true
            }
        });

        const totalRevenue = Number(
            revenue._sum.totalPrice || 0
        );

        // 3. Durée moyenne des locations terminées
        const completedReservations = await prisma.reservation.findMany({
            where: {
                ...where,
                status: 'COMPLETED'
            },
            select: {
                dateDebut: true,
                dateFin: true
            }
        });

        let averageDuration = 0;

        if (completedReservations.length > 0) {
            const totalDays = completedReservations.reduce(
                (total, reservation) => {
                    const duration =
                        reservation.dateFin.getTime() -
                        reservation.dateDebut.getTime();

                    return total + Math.ceil(
                        duration / (1000 * 60 * 60 * 24)
                    );
                },
                0
            );

            averageDuration = Number(
                (totalDays / completedReservations.length).toFixed(2)
            );
        }

        // 4. Véhicule le plus réservé
        // Les réservations annulées sont exclues
        const mostReserved = await prisma.reservation.groupBy({
            by: ['vehicleId'],
            where: {
                ...where,
                status: {
                    not: 'CANCELLED'
                }
            },
            _count: {
                vehicleId: true
            },
            orderBy: {
                _count: {
                    vehicleId: 'desc'
                }
            },
            take: 1
        });

        let mostReservedVehicle = null;

        if (mostReserved.length > 0) {
            const vehicle = await prisma.vehicle.findUnique({
                where: {
                    id: mostReserved[0].vehicleId
                }
            });

            mostReservedVehicle = {
                vehicle,
                reservationCount: mostReserved[0]._count.vehicleId
            };
        }

        return res.status(200).json({
            message: 'Statistiques récupérées avec succès',
            year,
            statistics: {
                totalReservations,
                totalRevenue,
                averageDuration,
                mostReservedVehicle
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Erreur lors du calcul des statistiques',
            error: error.message
        });
    }
};
// GET : Dernières réservations
export const getRecentReservations = async (req, res) => {
    try {
        // Récupérer la limite depuis les paramètres URL
        const limit = req.query.limit === undefined
            ? 5
            : Number(req.query.limit);

        // Vérifier la limite
        if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
            return res.status(400).json({
                message: 'La limite doit être comprise entre 1 et 100'
            });
        }

        // Récupérer les dernières réservations
        const reservations = await prisma.reservation.findMany({
            take: limit,

            orderBy: {
                createdAt: 'desc'
            },

            include: {
                customer: true,
                vehicle: true
            }
        });

        return res.status(200).json({
            message: 'Dernières réservations récupérées avec succès',
            count: reservations.length,
            reservations
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Erreur lors de la récupération des réservations',
            error: error.message
        });
    }
};