import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { clinicConfig, clinicLocationLabel } from "@/lib/clinic-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    `Visit ${clinicConfig.brandName} in ${clinicLocationLabel}, chat with us on WhatsApp, or email your questions.`,
};

const MAPS_EMBED_SRC =
  `https://www.google.com/maps?q=${encodeURIComponent(clinicConfig.location.mapQuery)}&output=embed`;

export default function ContactPage() {
  return (
    <div className="section">
      <div className="container">
        <div className="max-w-xl">
          <span className="eyebrow">Get in Touch</span>
          <h1 className="mt-3 font-display text-5xl font-medium">
            We're here before, during and after your session.
          </h1>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <Card>
              <CardContent className="p-7 flex items-start gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display font-semibold">Visit the Clinic</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {clinicConfig.location.displayAddress}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-7 flex items-start gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display font-semibold">Call Us</p>
                  <a href={`tel:${clinicConfig.contact.phoneE164}`} className="text-sm text-primary mt-1 inline-block">
                    {clinicConfig.contact.phoneDisplay}
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-7 flex items-start gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display font-semibold">Email</p>
                  <a href={`mailto:${clinicConfig.contact.email}`} className="text-sm text-primary mt-1 inline-block">
                    {clinicConfig.contact.email}
                  </a>
                </div>
              </CardContent>
            </Card>

            <Button asChild size="lg" className="w-full bg-[#25D366] hover:bg-[#1fb959] text-white shadow-lg shadow-[#25D366]/20">
              <Link
                href={`https://wa.me/${clinicConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                  `Hi ${clinicConfig.shortBrandName}, I'd like to ask about a physiotherapy consultation.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </Link>
            </Button>
          </div>

          <div className="glass-strong rounded-[2rem] overflow-hidden min-h-[420px]">
            <iframe
              title={`${clinicConfig.brandName} location`}
              src={MAPS_EMBED_SRC}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 420 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
