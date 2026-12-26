import { z } from "zod"

import { SERVICE_CATEGORY_NAMES } from "@/lib/constants"

export const serviceFormSchema = z.object({
  serviceName: z
    .string()
    .trim()
    .min(2, "Enter a service name.")
    .max(100, "Keep the service name under 100 characters."),
  category: z.enum(SERVICE_CATEGORY_NAMES, {
    error: "Select a service pillar.",
  }),
  description: z
    .string()
    .trim()
    .min(10, "Add a concise description (at least 10 characters).")
    .max(1200, "Keep the description under 1200 characters."),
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
