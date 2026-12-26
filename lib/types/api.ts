import type { UserRole } from "@/lib/types/auth"

export type ServiceStatus = "active" | "inactive"
export type AppointmentStatus = "pending" | "confirmed" | "cancelled"
export type PaymentStatus = "unpaid" | "paid"
export type TransactionStatus = "paid" | "failed"

export interface ServiceStep {
  title: string
  detail: string
}

export interface Service {
  _id: string
  title: string
  slug: string
  category: string
  summary?: string
  description: string
  highlights?: string[]
  steps?: ServiceStep[]
  prepNotes?: string
  tags?: string[]
  price: number
  duration: number
  image: string
  status: ServiceStatus
  isFeatured: boolean
  createdAt: string
}

export interface ApiUser {
  _id: string
  name: string
  email: string
  image: string | null
  phone: string
  role: UserRole
  isBlocked: boolean
  createdAt: string | null
}

export interface AppointmentServiceSummary {
  _id: string
  title: string
  category: string
  image: string
  duration: number
  slug: string
}

export interface Appointment {
  _id: string
  serviceId: string
  customerId: string
  appointmentDate: string
  timeSlot: string
  message: string
  servicePrice: number
  paymentStatus: PaymentStatus
  status: AppointmentStatus
  createdAt: string
  service: AppointmentServiceSummary | null
  customer?: ApiUser | null
}

export interface Transaction {
  _id: string
  appointmentId: string
  customerId: string
  amount: number
  currency: string
  stripeSessionId: string
  status: TransactionStatus
  createdAt: string
  appointment: {
    appointmentDate: string
    timeSlot: string
  } | null
  service: {
    _id: string
    title: string
    category: string
  } | null
  customer?: ApiUser | null
}

export interface CustomerDashboardStats {
  totalAppointments: number
  pendingAppointments: number
  confirmedAppointments: number
  cancelledAppointments: number
}

export interface AdminDashboardStats {
  totalCustomers: number
  activeServices: number
  totalAppointments: number
  pendingAppointments: number
  confirmedAppointments: number
  totalSuccessfulPayments: number
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

export interface CheckoutResponse {
  success: boolean
  url: string
}
