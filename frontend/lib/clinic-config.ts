// Public clinic details used across the website.
// Update this file when contact details, branding, or doctor details change.
// Do not put passwords, API keys, or other secrets here.
export const clinicConfig = {
  brandName: "Dr.Raveena Physiocare",
  shortBrandName: "Dr.Raveena Physiocare",
  doctor: {
    name: "Dr. Raveena Vimalanathan",
    shortName: "Dr. Raveena",
    role: "Lead Physiotherapist",
    credentials: "DPT, MSPT",
  },
  location: {
    area: "Tambaram",
    district: "Chengalpattu",
    state: "Tamil Nadu",
    displayAddress: "Tambaram, Chengalpattu, Tamil Nadu",
    mapQuery: "Tambaram, Chengalpattu, Tamil Nadu",
  },
  contact: {
    // Replace these sample values before publishing the website.
    phoneDisplay: "+91 98765 43210",
    phoneE164: "+919876543210",
    whatsappNumber: "919876543210",
    email: "care@vitalmotion.clinic",
  },
  siteUrl: "https://vitalmotion-physio.vercel.app",
} as const;

export const clinicLocationLabel = `${clinicConfig.location.area}, ${clinicConfig.location.district}`;
