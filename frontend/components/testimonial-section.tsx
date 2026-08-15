import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Priya Ramanathan",
    role: "Chronic Back Pain",
    quote:
      "Six weeks in and I'm gardening again without wincing. The home exercise plan actually fit my life instead of the other way around.",
  },
  {
    name: "Arjun Suresh",
    role: "ACL Recovery, Amateur Footballer",
    quote:
      "The online sessions were as hands-on as I could have hoped for — clear cues, real-time corrections, and a plan that adapted every week.",
  },
  {
    name: "Meenakshi Iyer",
    role: "Post-Surgery Rehabilitation",
    quote:
      "I was nervous about moving again after surgery. The team built confidence into every session, not just strength.",
  },
];

export function TestimonialSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="max-w-xl">
          <span className="eyebrow">Patient Stories</span>
          <h2 className="mt-3 font-display text-4xl font-medium">
            Progress you can feel, told in their words.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name}>
              <CardContent className="p-7">
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground/85">"{t.quote}"</p>
                <div className="mt-6">
                  <p className="font-display font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
