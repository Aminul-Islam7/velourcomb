import { z } from "zod"

export const serviceSearchSchema = z.object({
  query: z
    .string()
    .trim()
    .min(1, "Enter a service or treatment name to search.")
    .max(80, "Keep search terms under 80 characters."),
})

export type ServiceSearchInput = z.infer<typeof serviceSearchSchema>
