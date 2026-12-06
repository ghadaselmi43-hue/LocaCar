import { z } from "zod";

export const registerSchema = z.object({
    nom: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum([
        "ADMIN",
        "AGENT_CENTRE",
        "RESPONSABLE_STOCK"
    ]).optional()
});


export const loginSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(1, "Password is required")
});