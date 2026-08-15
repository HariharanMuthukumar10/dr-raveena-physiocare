const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface AppointmentPayload {
  name: string;
  phone: string;
  email: string;
  consultation_type: "online" | "offline";
  preferred_date: string; // ISO datetime string
  notes?: string;
}

export interface AppointmentResponse {
  id: string;
  status: string;
  meet_link?: string | null;
  message: string;
}

export async function createAppointment(
  payload: AppointmentPayload
): Promise<AppointmentResponse> {
  const res = await fetch(`${API_BASE_URL}/api/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Something went wrong." }));
    throw new Error(err.detail || "Failed to book appointment.");
  }

  return res.json();
}
