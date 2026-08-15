import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RecoveryArc } from "@/components/recovery-arc";
import { clinicConfig } from "@/lib/clinic-config";

export function Hero() {
  return (
    <section className="section pt-10 md:pt-16">
      <div className="container grid gap-14 lg:grid-cols-2 lg:items-center">
        <div className="animate-fade-up">
          <span className="eyebrow inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" /> {clinicConfig.location.area}'s Trusted Movement Clinic
          </span>
          <h1 className="mt-5 font-display text-5xl md:text-6xl leading-[1.05] font-medium text-balance">
            Every recovery
            <br />
            <span className="italic text-primary">follows a curve.</span>
            <br />
            We help you climb it.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-lg">
            {clinicConfig.shortBrandName} pairs hands-on physiotherapy expertise with a plan
            built around your body, your pace and your goals — in the clinic
            or over video, whichever gets you moving faster.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href="/appointment">
                Book a Consultation <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>

        </div>

        <div className="relative animate-fade-up [animation-delay:150ms] opacity-0 [animation-fill-mode:forwards]">
          <div className="glass-strong rounded-[2rem] p-8 md:p-10">
            <div className="flex items-center justify-between">
              <span className="eyebrow">The Recovery Curve</span>
              <span className="font-mono text-xs text-muted-foreground">Patient progress, week 1 → 8</span>
            </div>
            <RecoveryArc className="mt-6" labeled />
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-display text-2xl text-primary">92%</p>
                <p className="text-xs text-muted-foreground mt-1">Pain reduction*</p>
              </div>
              <div>
                <p className="font-display text-2xl text-primary">6 wks</p>
                <p className="text-xs text-muted-foreground mt-1">Avg. recovery</p>
              </div>
              <div>
                <p className="font-display text-2xl text-primary">4.9/5</p>
                <p className="text-xs text-muted-foreground mt-1">Patient rating</p>
              </div>
            </div>
          </div>
          <div
            className="absolute -bottom-6 -left-6 hidden md:block glass rounded-2xl px-5 py-4 animate-float-soft"
            aria-hidden
          >
            <p className="text-xs text-muted-foreground">Next available slot</p>
            <p className="font-display text-lg">Today, 4:30 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}
