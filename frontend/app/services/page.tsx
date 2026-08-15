import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services-data";
import { clinicConfig } from "@/lib/clinic-config";

export const metadata: Metadata = {
  title: "Services",
  description:
    `Back pain therapy, neck pain therapy, sports injury recovery and post-surgery rehabilitation — online or in-clinic at ${clinicConfig.brandName}.`,
};

export default function ServicesPage() {
  return (
    <div className="section">
      <div className="container">
        <div className="max-w-xl">
          <span className="eyebrow">Our Services</span>
          <h1 className="mt-3 font-display text-5xl font-medium">
            Physiotherapy built around your recovery, not a routine.
          </h1>
          <p className="mt-5 text-muted-foreground">
            Every program starts with a full assessment, so treatment is
            matched to your injury, your body and your goals.
          </p>
        </div>

        <div className="mt-14 space-y-6">
          {services.map((s, i) => (
            <div
              key={s.slug}
              id={s.slug}
              className="glass rounded-[2rem] p-8 md:p-10 grid md:grid-cols-[auto_1fr_auto] gap-8 items-start"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shrink-0">
                <s.icon className="h-7 w-7" />
              </span>
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h2 className="font-display text-2xl font-semibold">{s.title}</h2>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground border border-border rounded-full px-3 py-1">
                    <Clock className="h-3 w-3" /> {s.duration}
                  </span>
                </div>
                <p className="mt-3 text-muted-foreground max-w-2xl">{s.description}</p>
                <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
                  {s.points.map((p) => (
                    <li key={p} className="text-sm flex items-center gap-2 text-foreground/80">
                      <span className="h-1 w-1 rounded-full bg-accent shrink-0" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:self-center">
                <Button asChild>
                  <Link href={`/appointment?service=${s.slug}`}>
                    Book <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
