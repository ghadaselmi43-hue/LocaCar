import { z } from "zod";

export const createVehicleSchema = z.object({
    marque: z.string().trim().min(1),
    modele: z.string().trim().min(1),
    immatriculation: z.string().trim().min(1),
    categorie: z.enum(["ECONOMY", "COMPACT", "SUV", "LUXURY"]),
    prixJournalier: z.number().nonnegative(),
    annee: z.number().int(),
    agenceId: z.number().int().positive(),
    disponible: z.boolean().optional()
});
