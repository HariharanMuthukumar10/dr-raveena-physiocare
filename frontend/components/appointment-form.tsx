"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarClock, CheckCircle2, Loader2, Video, Building2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createAppointment } from "@/lib/api";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(15, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  consultation_type: z.enum(["online", "offline"], {
    required_error: "Choose a consultation type",
  }),
  preferred_date: z.string().min(1, "Choose a preferred date and time"),
  notes: z.string().max(500).optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function AppointmentForm() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { consultation_type: "offline" },
  });

  const [result, setResult] = React.useState<{
    status: "success" | "error";
    message: string;
    meetLink?: string | null;
    appointmentStatus?: string;
  } | null>(null);

  async function onSubmit(values: FormValues) {
    setResult(null);
    try {
      const res = await createAppointment({
        ...values,
        // Keep the time selected by the patient in Indian local time.
        // The backend stores and schedules this as an Asia/Kolkata appointment.
        preferred_date: values.preferred_date,
      });
      setResult({
        status: "success",
        message: res.message,
        meetLink: res.meet_link,
        appointmentStatus: res.status,
      });
      reset();
    } catch (err: any) {
      setResult({ status: "error", message: err.message || "Please try again." });
    }
  }

  const minDate = (() => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  })();

  return (
    <Card className="glass-strong">
      <CardContent className="p-7 md:p-9">
        {result?.status === "success" ? (
          <div className="flex flex-col items-center text-center py-10 animate-fade-up">
            <CheckCircle2 className="h-14 w-14 text-primary" />
            <h3 className="mt-5 font-display text-2xl font-semibold">
              {result.appointmentStatus === "confirmed" ? "Appointment confirmed" : "Appointment requested"}
            </h3>
            <p className="mt-2 text-muted-foreground max-w-sm">{result.message}</p>
            {result.meetLink && (
              <a
                href={result.meetLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground"
              >
                <Video className="h-4 w-4" /> Your Google Meet link
              </a>
            )}
            <Button variant="outline" className="mt-6" onClick={() => setResult(null)}>
              Book another session
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" placeholder="Anjali Krishnan" {...register("name")} />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone number</Label>
                <Input id="phone" placeholder="+91 98765 43210" {...register("phone")} />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Consultation type</Label>
                <Controller
                  control={control}
                  name="consultation_type"
                  render={({ field }) => (
                    <div className="grid grid-cols-2 gap-3">
                      {(
                        [
                          { value: "offline", label: "In-Clinic", icon: Building2 },
                          { value: "online", label: "Online", icon: Video },
                        ] as const
                      ).map((opt) => (
                        <button
                          type="button"
                          key={opt.value}
                          onClick={() => field.onChange(opt.value)}
                          className={cn(
                            "flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm transition-colors",
                            field.value === opt.value
                              ? "border-primary bg-primary/10 text-primary font-medium"
                              : "border-input text-muted-foreground hover:bg-muted"
                          )}
                        >
                          <opt.icon className="h-4 w-4" /> {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferred_date">Preferred date & time</Label>
                <div className="relative">
                  <CalendarClock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="preferred_date"
                    type="datetime-local"
                    min={minDate}
                    className="pl-10"
                    {...register("preferred_date")}
                  />
                </div>
                {errors.preferred_date && (
                  <p className="text-xs text-destructive">{errors.preferred_date.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes for the physiotherapist (optional)</Label>
              <Textarea
                id="notes"
                placeholder="Briefly describe your symptoms, injury, or goals for this session..."
                {...register("notes")}
              />
            </div>

            {result?.status === "error" && (
              <p className="text-sm text-destructive">{result.message}</p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Booking your session...
                </>
              ) : (
                "Confirm Appointment"
              )}
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Once the clinic confirms your slot, you&apos;ll receive an email. Online sessions include a Google Meet link.
            </p>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
