import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ServiceCard({
  icon: Icon,
  title,
  description,
  points,
  index,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  index: number;
}) {
  return (
    <Card className="group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <CardContent className="p-7">
        <div className="flex items-start justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Icon className="h-6 w-6" />
          </span>
          <span className="font-mono text-xs text-muted-foreground">{String(index).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        <ul className="mt-4 space-y-1.5">
          {points.map((p) => (
            <li key={p} className="text-sm flex items-center gap-2 text-foreground/80">
              <span className="h-1 w-1 rounded-full bg-accent" /> {p}
            </li>
          ))}
        </ul>
        <Link
          href="/appointment"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5 transition-all"
        >
          Book this therapy <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}
