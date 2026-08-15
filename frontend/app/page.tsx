import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Award, GraduationCap, HeartPulse } from "lucide-react";
import { Hero } from "@/components/hero";
import { ServiceCard } from "@/components/service-card";
import { TestimonialSection } from "@/components/testimonial-section";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services-data";
import { clinicConfig } from "@/lib/clinic-config";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Services preview */}
      <section className="section">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <span className="eyebrow">What We Treat</span>
              <h2 className="mt-3 font-display text-4xl font-medium">
                Focused therapy for the injuries that slow you down.
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/services">
                All services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} index={i + 1} icon={s.icon} title={s.title} description={s.short} points={s.points.slice(0, 3)} />
            ))}
          </div>
        </div>
      </section>

      {/* About doctor */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="glass-strong rounded-[2rem] overflow-hidden aspect-[4/5] relative">
              <Image
                src="/doctor-portrait.jpg"
                alt={`${clinicConfig.doctor.name}, ${clinicConfig.doctor.role} at ${clinicConfig.shortBrandName}`}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 480px, 100vw"
                priority={false}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden md:flex glass rounded-2xl px-5 py-4 items-center gap-3">
              <Award className="h-6 w-6 text-accent" />
              <div>
                <p className="font-display text-sm font-semibold">{clinicConfig.doctor.credentials}</p>
                <p className="text-xs text-muted-foreground">Registered Physiotherapist</p>
              </div>
            </div>
          </div>

          <div>
            <span className="eyebrow">Meet Your Physiotherapist</span>
            <h2 className="mt-3 font-display text-4xl font-medium">{clinicConfig.doctor.name}</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              {clinicConfig.doctor.shortName} specializes in orthopedic and sports rehabilitation. She combines
              manual therapy, guided exercise and patient education into a
              single plan — built to fit real, busy lives, not just clinic
              hours.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-5">
              <div className="flex items-start gap-3">
                <GraduationCap className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Doctorate in Physical Therapy</p>
                  <p className="text-xs text-muted-foreground">SRM Institute</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <HeartPulse className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Sports Rehab Certified</p>
                  <p className="text-xs text-muted-foreground">ISCP Accredited</p>
                </div>
              </div>
            </div>
            <Button asChild className="mt-8">
              <Link href="/about">Read Full Profile</Link>
            </Button>
          </div>
        </div>
      </section>

      <TestimonialSection />

      {/* CTA */}
      <section className="container">
        <div className="glass-strong rounded-[2rem] px-8 py-14 md:px-16 md:py-20 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-medium max-w-2xl mx-auto">
            Your recovery curve starts with one session.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            Choose online or in-clinic — we'll build the plan around you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/appointment">Book a Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Talk to Us First</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
