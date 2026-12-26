import { z } from "zod"

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Keep your name under 80 characters."),
  phone: z
    .string()
    .trim()
    .max(30, "Keep your phone number under 30 characters."),
  image: z.string().optional(),
})

export type ProfileInput = z.infer<typeof profileSchema>
