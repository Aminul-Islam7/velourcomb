import type { ApiResponse, CheckoutResponse } from "@/lib/types/api"

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/$/, "")

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  token?: string | null
  body?: unknown
}

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as { message?: string }
    if (typeof payload?.message === "string" && payload.message.trim()) {
      return payload.message
    }
  } catch {
    // Non-JSON response body
  }

  if (response.status === 401) return "Please log in to continue."
  if (response.status === 403)
    return "You do not have permission to perform this action."
  if (response.status === 404) return "The requested record was not found."
  return "Something went wrong. Please try again."
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { token, body, headers: customHeaders, ...rest } = options
  const headers = new Headers(customHeaders)

  if (body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json")
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    const message = await parseErrorMessage(response)
    throw new ApiError(response.status, message)
  }

  const payload = (await response.json()) as ApiResponse<T>
  return payload.data
}

export async function apiCheckout(
  appointmentId: string,
  token: string
): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/api/payments/checkout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ appointmentId }),
  })

  if (!response.ok) {
    const message = await parseErrorMessage(response)
    throw new ApiError(response.status, message)
  }

  const payload = (await response.json()) as CheckoutResponse
  if (!payload.url) {
    throw new ApiError(500, "Could not start checkout session.")
  }
  return payload.url
}

export function buildServicesQuery(params: {
  search?: string
  category?: string
  sort?: string
  featured?: boolean
}): string {
  const query = new URLSearchParams()
  if (params.search?.trim()) query.set("search", params.search.trim())
  if (params.category?.trim() && params.category !== "All") {
    query.set("category", params.category.trim())
  }
  if (params.sort === "price_asc" || params.sort === "price_desc") {
    query.set("sort", params.sort)
  }
  if (params.featured) query.set("featured", "true")
  const qs = query.toString()
  return qs ? `?${qs}` : ""
}
