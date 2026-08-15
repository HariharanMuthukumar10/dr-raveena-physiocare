import { Activity, Bone, Dumbbell, HeartPulse, type LucideIcon } from "lucide-react";

export interface ServiceInfo {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  description: string;
  points: string[];
  duration: string;
}

export const services: ServiceInfo[] = [
  {
    slug: "back-pain-therapy",
    title: "Back Pain Therapy",
    icon: Bone,
    short: "Targeted relief for acute and chronic lower & upper back pain.",
    description:
      "A structured combination of manual therapy, core stabilization and posture correction designed to relieve pain and prevent recurrence — whether it stems from a desk job, disc issue, or old injury.",
    points: [
      "Postural and ergonomic assessment",
      "Manual therapy & spinal mobilization",
      "Core and lumbar stabilization program",
      "Take-home exercise plan with progress tracking",
    ],
    duration: "45–60 min sessions",
  },
  {
    slug: "neck-pain-therapy",
    title: "Neck Pain Therapy",
    icon: Activity,
    short: "Relief from stiffness, cervical strain and tension headaches.",
    description:
      "Gentle mobilization and targeted strengthening to restore range of motion in the cervical spine, reduce tension-related headaches, and correct the postural habits that cause them.",
    points: [
      "Cervical range-of-motion assessment",
      "Soft tissue release & trigger point therapy",
      "Deep neck flexor strengthening",
      "Screen-time posture coaching",
    ],
    duration: "30–45 min sessions",
  },
  {
    slug: "sports-injury-recovery",
    title: "Sports Injury Recovery",
    icon: Dumbbell,
    short: "Return-to-play programs for ligament, muscle & joint injuries.",
    description:
      "Sport-specific rehabilitation for sprains, strains, ACL/MCL injuries and overuse conditions, with a phased plan that safely rebuilds strength, agility and confidence before you're cleared to play.",
    points: [
      "Injury-specific biomechanical assessment",
      "Progressive strength & agility phases",
      "Sport-specific movement retraining",
      "Return-to-play readiness testing",
    ],
    duration: "45–60 min sessions",
  },
  {
    slug: "post-surgery-rehabilitation",
    title: "Post-Surgery Rehabilitation",
    icon: HeartPulse,
    short: "Structured recovery plans after orthopedic surgery.",
    description:
      "A carefully phased rehab program following joint replacements, ligament reconstructions or spinal surgery — focused on restoring mobility, strength and independence safely, at the right pace.",
    points: [
      "Post-op assessment aligned with surgeon's protocol",
      "Scar tissue & swelling management",
      "Progressive mobility and strength phases",
      "Functional independence training",
    ],
    duration: "45–60 min sessions",
  },
];
