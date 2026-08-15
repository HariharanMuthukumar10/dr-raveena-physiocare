import type { Metadata } from "next";
import { CalendarCheck, Mail, Video } from "lucide-react";
import { AppointmentForm } from "@/components/appointment-form";
import { clinicConfig } from "@/lib/clinic-config";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    `Book an online or offline physiotherapy consultation with ${clinicConfig.brandName}.`,
};

export default function AppointmentPage() {
  return (
    <div className="section">
      <div className="container grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <div>
          <span className="eyebrow">Book a Session</span>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-medium">
            Let's get your recovery moving.
          </h1>
          <p className="mt-5 text-muted-foreground max-w-md">
            Fill in a few details and we'll confirm your slot instantly.
            Choose an online video session or visit us in-clinic.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                <CalendarCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium">Instant confirmation</p>
                <p className="text-sm text-muted-foreground">
                  Your slot is added to our calendar the moment you book.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                <Video className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium">Google Meet for online visits</p>
                <p className="text-sm text-muted-foreground">
                  A secure video link is generated automatically and emailed to you.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium">Email reminders</p>
                <p className="text-sm text-muted-foreground">
                  You and your physiotherapist both receive full session details.
                </p>
              </div>
            </div>
          </div>
        </div>

        <AppointmentForm />
      </div>
    </div>
  );
}
