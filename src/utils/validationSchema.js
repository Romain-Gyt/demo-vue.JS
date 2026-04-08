import { z } from "zod";

export const equipmentSchema = z.object({
    name: z.string()
        .min(3,"Le nom doit contenir au moins 3 caractères")
        .max(50,"Le nom est trop long (max 50)"),
    type: z.string().min(1,"Le type est obligatoire"),
    purchaseDate: z.string()
        .min(1,"La date est obligatoire")
        .refine((date) => new Date(date) <= new Date(), {
            message: "La date d'achat ne peut être dans le futur"
        }),
})