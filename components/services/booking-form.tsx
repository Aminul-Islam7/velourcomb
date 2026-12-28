"use client"

import * as React from "react"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckCircle2Icon, Loader2Icon } from "lucide-react"
import { useForm, useWatch } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ApiError, apiRequest } from "@/lib/api"
import { getClientJwtToken } from "@/lib/auth-client"
import {
  formatAppointmentDate,
  formatDuration,
  formatTimeRange,
  formatUsd,
  getAvailableSlotStarts,
  getSlotGroup,
  getTodayDateString,
  isSlotInPast,
} from "@/lib/format"
import { bookingSchema, type BookingInput } from "@/lib/schemas/booking"
import type { Service } from "@/lib/types/api"
import { cn } from "@/lib/utils"

const SLOT_GROUPS = ["Morning", "Afternoon", "Evening"] as const

export function BookingForm({
  service,
  userRole,
}: {
  service: Service
  userRole: "customer" | "admin"
}) {
  const today = React.useMemo(() => getTodayDateString(), [])
  const validSlots = React.useMemo(
    () => getAvailableSlotStarts(service.duration),
    [service.duration]
  )
  const [bookedSlots, setBookedSlots] = React.useState<Set<string>>(new Set())
  const [slotsLoading, setSlotsLoading] = React.useState(false)
  const [slotsError, setSlotsError] = React.useState<string | null>(null)
  const [submitError, setSubmitError] = React.useState<string | null>(null)
  const [bookedConfirmation, setBookedConfirmation] = React.useState<{
    appointmentDate: string
    timeSlot: string
  } | null>(null)

  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      appointmentDate: today,
      timeSlot: undefined,
      message: "",
    },
  })

  const selectedDate = useWatch({ control, name: "appointmentDate" })
  const selectedSlot = useWatch({ control, name: "timeSlot" })

  const loadBookedSlots = React.useCallback(async (date: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return
    setSlotsLoading(true)
    setSlotsError(null)
    try {
      const token = await getClientJwtToken()
      if (!token) return
      const taken = await apiRequest<string[]>(
        `/api/appointments/booked-slots?date=${encodeURIComponent(date)}&duration=${service.duration}`,
        { token }
      )
      setBookedSlots(new Set(taken))
    } catch (err) {
      console.error("Failed to fetch booked slots:", err)
      setSlotsError("Could not refresh availability for this date.")
    } finally {
      setSlotsLoading(false)
    }
  }, [])

  React.useEffect(() => {
    if (userRole !== "customer" || !selectedDate) return
    if (!/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) return

    let active = true
    getClientJwtToken()
      .then((token) => {
        if (!token) return null
        return apiRequest<string[]>(
          `/api/appointments/booked-slots?date=${encodeURIComponent(selectedDate)}&duration=${service.duration}`,
          { token }
        )
      })
      .then((taken) => {
        if (active && taken) {
          setBookedSlots(new Set(taken))
          setSlotsError(null)
        }
      })
      .catch((err) => {
        console.error("Failed to fetch booked slots:", err)
        if (active) {
          setSlotsError("Could not refresh availability for this date.")
        }
      })
    return () => {
      active = false
    }
  }, [selectedDate, service.duration, userRole])

  React.useEffect(() => {
    if (
      selectedSlot &&
      (bookedSlots.has(selectedSlot) ||
        isSlotInPast(selectedDate, selectedSlot))
    ) {
      setValue("timeSlot", undefined as unknown as BookingInput["timeSlot"])
    }
  }, [bookedSlots, selectedDate, selectedSlot, setValue])

  async function onSubmit(values: BookingInput) {
    setSubmitError(null)
    try {
      const token = await getClientJwtToken()
      if (!token) {
        setSubmitError("Your session expired. Please log in again.")
        return
      }

      await apiRequest("/api/appointments", {
        method: "POST",
        token,
        body: {
          serviceId: service._id,
          appointmentDate: values.appointmentDate,
          timeSlot: values.timeSlot,
          message: values.message,
        },
      })

      setBookedConfirmation({
        appointmentDate: values.appointmentDate,
        timeSlot: values.timeSlot,
      })
      toast.success("Appointment request submitted")
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setSubmitError(
          "That date and time slot was just booked. Please pick another open slot."
        )
        void loadBookedSlots(values.appointmentDate)
        return
      }
      console.error("Booking submission failed:", err)
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Could not submit your booking request. Please try again."
      )
    }
  }

  if (userRole === "admin") {
    return (
      <div className="space-y-5 rounded-2xl bg-surface-subtle p-7 sm:p-8">
        <h2 className="font-display text-3xl font-semibold text-primary">
          Admin view
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Bookings are reserved by customer accounts. Use the Admin dashboard to
          edit this treatment or manage salon appointments.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button
            shape="pill"
            size="lg"
            render={<Link href="/dashboard/admin/services" />}
            nativeButton={false}
          >
            Manage services
          </Button>
          <Button
            variant="outline"
            shape="pill"
            size="lg"
            render={<Link href="/dashboard/admin/appointments" />}
            nativeButton={false}
          >
            View appointments
          </Button>
        </div>
      </div>
    )
  }

  if (bookedConfirmation) {
    return (
      <div className="space-y-6 rounded-2xl bg-surface-subtle p-7 sm:p-9">
        <div className="inline-flex size-12 items-center justify-center rounded-full bg-status-confirmed-bg text-status-confirmed-fg">
          <CheckCircle2Icon className="size-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-4xl font-semibold text-primary">
            Request received
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Your booking request for{" "}
            <strong className="font-medium text-primary">
              {service.title}
            </strong>{" "}
            on{" "}
            <span className="tabular-nums">
              {formatAppointmentDate(bookedConfirmation.appointmentDate)} at{" "}
              {bookedConfirmation.timeSlot}
            </span>{" "}
            is pending salon confirmation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            size="lg"
            shape="pill"
            className="h-12 px-7"
            render={<Link href="/dashboard/appointments" />}
            nativeButton={false}
          >
            View my appointments
          </Button>
          <Button
            variant="outline"
            size="lg"
            shape="pill"
            className="h-12 px-7"
            onClick={() => {
              setBookedConfirmation(null)
              void loadBookedSlots(bookedConfirmation.appointmentDate)
            }}
          >
            Book another slot
          </Button>
        </div>
      </div>
    )
  }

  const openCount = validSlots.filter(
    (slot) => !bookedSlots.has(slot) && !isSlotInPast(selectedDate, slot)
  ).length

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-7 rounded-2xl bg-surface-subtle p-6 sm:p-8"
      noValidate
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-border pb-5">
        <div>
          <h2 className="font-display text-3xl font-semibold text-primary sm:text-4xl">
            Reserve a slot
          </h2>
          <p className="mt-1 text-sm text-muted-foreground tabular-nums">
            {formatDuration(service.duration)} session, open 10:00 AM –
            9:00 PM
          </p>
        </div>
        <span className="text-2xl font-semibold text-primary tabular-nums">
          {formatUsd(service.price)}
        </span>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="rounded-xl bg-status-cancelled-bg px-4 py-3 text-sm font-medium text-status-cancelled-fg"
        >
          {submitError}
        </div>
      ) : null}

      {/* Date Picker */}
      <div className="space-y-2">
        <Label htmlFor="booking-date">Preferred date</Label>
        <Input
          id="booking-date"
          type="date"
          min={today}
          className="h-12 bg-background text-base tabular-nums"
          aria-invalid={Boolean(errors.appointmentDate)}
          {...register("appointmentDate")}
        />
        {errors.appointmentDate ? (
          <p className="text-xs font-medium text-destructive" role="alert">
            {errors.appointmentDate.message}
          </p>
        ) : null}
      </div>

      {/* Half-Hour Time Slot Selector */}
      <fieldset className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <legend className="text-sm font-medium text-primary">
            Select time slot
          </legend>
          <span className="text-xs text-muted-foreground tabular-nums">
            {slotsLoading ? "Checking availability..." : `${openCount} open`}
          </span>
        </div>

        {slotsError ? (
          <p className="text-xs font-medium text-destructive" role="alert">
            {slotsError}
          </p>
        ) : null}

        <div className="space-y-4">
          {SLOT_GROUPS.map((group) => {
            const slots = validSlots.filter(
              (slot) => getSlotGroup(slot) === group
            )
            if (slots.length === 0) return null
            return (
              <div key={group} className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  {group}
                </p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {slots.map((slot) => {
                    const isBooked = bookedSlots.has(slot)
                    const isPast = isSlotInPast(selectedDate, slot)
                    const isUnavailable = isBooked || isPast
                    const isSelected = selectedSlot === slot
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isUnavailable || slotsLoading}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setValue("timeSlot", slot as BookingInput["timeSlot"], {
                            shouldValidate: true,
                          })
                        }
                        className={cn(
                          "min-h-11 rounded-lg px-2 py-2 text-xs font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm",
                          isSelected &&
                            "bg-primary text-primary-foreground shadow-ambient",
                          !isSelected &&
                            !isUnavailable &&
                            "bg-background text-foreground hover:bg-velour-200/75 dark:hover:bg-velour-800",
                          isUnavailable &&
                            "cursor-not-allowed bg-background/45 text-muted-foreground/55 line-through"
                        )}
                      >
                        {slot}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {errors.timeSlot ? (
          <p className="text-xs font-medium text-destructive" role="alert">
            {errors.timeSlot.message}
          </p>
        ) : null}
      </fieldset>

      {/* Optional Note */}
      <div className="space-y-2">
        <Label htmlFor="booking-message">Notes for your stylist (optional)</Label>
        <Textarea
          id="booking-message"
          rows={3}
          placeholder="Preferences, sensitivities, or styling notes..."
          className="bg-background text-base"
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-xs font-medium text-destructive" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {/* Summary & Submit */}
      <div className="space-y-4 border-t border-border pt-5">
        {selectedSlot ? (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Selected window</span>
            <span className="font-semibold text-primary tabular-nums">
              {formatTimeRange(selectedSlot, service.duration)}
            </span>
          </div>
        ) : null}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Status after request</span>
          <span className="font-medium text-primary">
            Pending confirmation (pay after approval)
          </span>
        </div>
        <Button
          type="submit"
          size="lg"
          shape="pill"
          disabled={isSubmitting || slotsLoading}
          className="h-14 w-full text-base"
        >
          {isSubmitting ? (
            <>
              <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />
              <span>Submitting request...</span>
            </>
          ) : (
            `Request appointment`
          )}
        </Button>
      </div>
    </form>
  )
}
