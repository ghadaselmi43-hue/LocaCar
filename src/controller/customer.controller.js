import prisma from '../database/prisma.js';

// GET : Liste des clients
export const getCustomers = async (req, res) => {
    try {
        if (!['ADMIN', 'AGENT'].includes(req.user.role)) {
            return res.status(403).json({
                message: 'Accès interdit'
            });
        }

        const customers = await prisma.customer.findMany({
            select: {
                id: true,
                nom: true,
                prenom: true,
                email: true,
                telephone: true,
                adresse: true,
                createdAt: true
            }
        });

        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET : Détail d'un client
export const getCustomerById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const isOwner = req.user.role === 'CUSTOMER' &&
            req.user.id === id;

        if (!isOwner && !['ADMIN', 'AGENT'].includes(req.user.role)) {
            return res.status(403).json({
                message: 'Accès interdit'
            });
        }

        const customer = await prisma.customer.findUnique({
            where: { id },
            select: {
                id: true,
                nom: true,
                prenom: true,
                email: true,
                telephone: true,
                adresse: true,
                createdAt: true
            }
        });

        if (!customer) {
            return res.status(404).json({
                message: 'Client introuvable'
            });
        }

        res.json(customer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST : Créer un client
export const createCustomer = async (req, res) => {
    try {
        const { nom, prenom, email, telephone, adresse } = req.body;

        if (!nom || !prenom || !email) {
            return res.status(400).json({
                message: 'Nom, prénom et email sont obligatoires'
            });
        }

        const customer = await prisma.customer.create({
            data: {
                nom,
                prenom,
                email,
                telephone,
                adresse,
                role: 'CUSTOMER'
            },
            select: {
                id: true,
                nom: true,
                prenom: true,
                email: true,
                telephone: true,
                adresse: true
            }
        });

        res.status(201).json({
            message: 'Client créé avec succès',
            customer
        });
    } catch (error) {
        if (error.code === 'P2002') {
            return res.status(409).json({
                message: 'Cet email existe déjà'
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// PUT : Remplacer les informations du client
export const updateCustomer = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const isOwner = req.user.role === 'CUSTOMER' &&
            req.user.id === id;

        if (!isOwner && req.user.role !== 'ADMIN') {
            return res.status(403).json({
                message: 'Vous ne pouvez pas modifier ce profil'
            });
        }

        const { nom, prenom, email, telephone, adresse } = req.body;

        if (!nom || !prenom || !email) {
            return res.status(400).json({
                message: 'Nom, prénom et email sont obligatoires pour PUT'
            });
        }

        const data = { nom, prenom, email, telephone, adresse };

        if (req.user.role === 'ADMIN' && req.body.role) {
            data.role = req.body.role;
        }

        const customer = await prisma.customer.update({
            where: { id },
            data,
            select: {
                id: true,
                nom: true,
                prenom: true,
                email: true,
                telephone: true,
                adresse: true
            }
        });

        res.json({
            message: 'Profil remplacé avec succès',
            customer
        });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({
                message: 'Client introuvable'
            });
        }

        if (error.code === 'P2002') {
            return res.status(409).json({
                message: 'Email déjà utilisé'
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// PATCH : Modifier partiellement un client
export const patchCustomer = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const isOwner = req.user.role === 'CUSTOMER' &&
            req.user.id === id;

        if (!isOwner && req.user.role !== 'ADMIN') {
            return res.status(403).json({
                message: 'Modification non autorisée'
            });
        }

        const allowedFields = [
            'nom',
            'prenom',
            'email',
            'telephone',
            'adresse'
        ];

        const data = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                data[field] = req.body[field];
            }
        }

        if (req.user.role === 'ADMIN' && req.body.role !== undefined) {
            data.role = req.body.role;
        }

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                message: 'Aucune information à modifier'
            });
        }

        const customer = await prisma.customer.update({
            where: { id },
            data,
            select: {
                id: true,
                nom: true,
                prenom: true,
                email: true,
                telephone: true,
                adresse: true
            }
        });

        res.json({
            message: 'Profil modifié avec succès',
            customer
        });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({
                message: 'Client introuvable'
            });
        }

        if (error.code === 'P2002') {
            return res.status(409).json({
                message: 'Email déjà utilisé'
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// DELETE : Supprimer un client
export const deleteCustomer = async (req, res) => {
    try {
        if (req.user.role !== 'ADMIN') {
            return res.status(403).json({
                message: 'Seul un administrateur peut supprimer un client'
            });
        }

        const id = Number(req.params.id);

        const customer = await prisma.customer.findUnique({
            where: { id }
        });

        if (!customer) {
            return res.status(404).json({
                message: 'Client introuvable'
            });
        }

        // Vérifier les réservations actives
        const activeReservations = await prisma.reservation.count({
            where: {
                customerId: id,
                status: {
                    in: ['PENDING', 'CONFIRMED', 'ACTIVE']
                }
            }
        });

        if (activeReservations > 0) {
            return res.status(400).json({
                message: 'Impossible de supprimer ce client : il possède des réservations actives'
            });
        }

        await prisma.customer.delete({
            where: { id }
        });

        res.json({
            message: 'Client supprimé avec succès'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};