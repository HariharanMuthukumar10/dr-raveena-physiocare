import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, HeartPulse, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RecoveryArc } from "@/components/recovery-arc";
import { clinicConfig, clinicLocationLabel } from "@/lib/clinic-config";

export const metadata: Metadata = {
  title: `About ${clinicConfig.doctor.name}`,
  description:
    `Meet ${clinicConfig.doctor.name}, lead physiotherapist at ${clinicConfig.shortBrandName}.`,
};

const credentials = [
  { icon: GraduationCap, title: "Doctorate in Physical Therapy", subtitle: "SRM Institute of Health Sciences" },
  { icon: HeartPulse, title: "Sports Rehabilitation Certified", subtitle: "ISCP Accredited Practitioner" },
];

export default function AboutPage() {
  return (
    <div className="section">
      <div className="container grid gap-14 lg:grid-cols-2 lg:items-start">
        <div className="lg:sticky lg:top-28">
          <div className="glass-strong rounded-[2rem] overflow-hidden aspect-[4/5] relative">
            <Image
              src="/doctor-portrait.jpg"
              alt={clinicConfig.doctor.name}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3">
            {credentials.map((c) => (
              <div key={c.title} className="glass rounded-xl p-4 flex items-center gap-3">
                <c.icon className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium">{c.title}</p>
                  <p className="text-xs text-muted-foreground">{c.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="eyebrow">About the Physiotherapist</span>
          <h1 className="mt-3 font-display text-5xl font-medium">{clinicConfig.doctor.name}</h1>
          <p className="mt-2 text-muted-foreground">{clinicConfig.doctor.credentials} · {clinicConfig.doctor.role}, {clinicConfig.shortBrandName}</p>

          <div className="mt-8 space-y-5 text-foreground/85 leading-relaxed">
            <p>
              {clinicConfig.doctor.shortName} founded {clinicConfig.shortBrandName} to support
              athletes, office professionals and post-surgical patients
              across leading orthopedic hospitals in Chennai and Coimbatore.
              Her approach is simple: treat the cause, not just the
              symptom, and give every patient a plan they can actually
              follow.
            </p>
            <p>
              She specializes in manual therapy, sports injury
              rehabilitation and post-operative recovery — combining
              hands-on techniques with progressive, measurable exercise
              programs. Patients frequently note her focus on education:
              understanding *why* an exercise matters tends to make people
              stick with it.
            </p>
            <p>
              Outside the clinic, {clinicConfig.doctor.shortName} mentors junior physiotherapists
              and runs community workshops on posture and injury prevention
              for local sports clubs and schools around {clinicLocationLabel}.
            </p>
          </div>

          <div className="mt-10 glass rounded-2xl p-7">
            <Quote className="h-6 w-6 text-accent" />
            <p className="mt-3 font-display text-xl italic">
              "Recovery isn't linear, but it is predictable when you follow
              the right curve — my job is to help you find yours."
            </p>
          </div>

          <div className="mt-8">
            <RecoveryArc className="max-w-md" />
          </div>

          <Button asChild size="lg" className="mt-8">
            <Link href="/appointment">Book a Session with {clinicConfig.doctor.shortName}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
