import { z } from "zod"

import { SERVICE_CATEGORY_NAMES } from "@/lib/constants"

export const serviceStepSchema = z.object({
  title: z.string().trim().min(1, "Enter a step title.").max(100),
  detail: z.string().trim().min(1, "Enter a step detail.").max(400),
})

export const serviceFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Enter a service name.")
    .max(100, "Keep the service name under 100 characters."),
  category: z.enum(SERVICE_CATEGORY_NAMES, {
    error: "Select a category.",
  }),
  summary: z
    .string()
    .trim()
    .max(240, "Keep the summary under 240 characters.")
    .optional(),
  description: z
    .string()
    .trim()
    .min(10, "Add a concise description (at least 10 characters).")
    .max(1200, "Keep the description under 1200 characters."),
  highlightsText: z.string().optional(),
  steps: z.array(serviceStepSchema),
  prepNotes: z
    .string()
    .trim()
    .max(500, "Keep prep notes under 500 characters.")
    .optional(),
  tagsText: z.string().optional(),
  price: z
    .number({ error: "Enter a valid price in USD." })
    .positive("Price must be greater than $0."),
  duration: z
    .number({ error: "Enter a valid duration in minutes." })
    .int("Use whole minutes.")
    .positive("Duration must be greater than 0 minutes."),
  image: z.string().url("Upload a service image."),
  status: z.enum(["active", "inactive"]),
  isFeatured: z.boolean(),
})

export type ServiceFormInput = z.infer<typeof serviceFormSchema>
