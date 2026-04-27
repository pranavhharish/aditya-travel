import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  trip: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  message: z.string().optional(),
  tripTitle: z.string().optional(),
  source: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = schema.parse(body);

    console.log("New booking request:", {
      trip: data.tripTitle || data.trip,
      name: data.name,
      email: data.email,
      phone: data.phone,
      source: data.source,
      message: data.message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Booking error:", err);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
