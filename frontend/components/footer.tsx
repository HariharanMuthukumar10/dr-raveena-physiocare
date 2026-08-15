import Link from "next/link";
import { Activity, Mail, MapPin, Phone } from "lucide-react";
import { clinicConfig } from "@/lib/clinic-config";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border/60">
      <div className="container py-14 grid gap-10 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Activity className="h-4.5 w-4.5" />
            </span>
            {clinicConfig.shortBrandName}
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Evidence-based physiotherapy for pain relief, sports recovery and
            long-term movement health — online or in our {clinicConfig.location.area} clinic.
          </p>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Clinic</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services" className="text-muted-foreground hover:text-primary">Services</Link></li>
            <li><Link href="/about" className="text-muted-foreground hover:text-primary">About the Doctor</Link></li>
            <li><Link href="/appointment" className="text-muted-foreground hover:text-primary">Book Appointment</Link></li>
            <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Reach us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
              {clinicConfig.location.displayAddress}
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4 text-accent shrink-0" />
              <a href={`tel:${clinicConfig.contact.phoneE164}`}>{clinicConfig.contact.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4 text-accent shrink-0" />
              <a href={`mailto:${clinicConfig.contact.email}`}>{clinicConfig.contact.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Hours</h4>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>Mon – Sat: 9:00 AM – 7:00 PM</li>
            <li>Sunday: Online consultations only</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {clinicConfig.brandName}. All rights reserved.
      </div>
    </footer>
  );
}
