
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    let body;

    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON request." },
        { status: 400 }
      );
    }

    const name =
      typeof body.name === "string" ? body.name.trim() : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const phone =
      typeof body.phone === "string" ? body.phone.trim() : "";

    const eventType =
      typeof body.eventType === "string"
        ? body.eventType.trim()
        : "";

    const venue =
      typeof body.venue === "string" ? body.venue.trim() : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    const guestCount = Number(body.guestCount);

    const parsedDate =
      typeof body.eventDate === "string"
        ? new Date(body.eventDate)
        : new Date(NaN);

    // Required fields
    if (
      !name ||
      !email ||
      !phone ||
      !eventType ||
      !venue ||
      !body.eventDate ||
      body.guestCount === undefined ||
      body.guestCount === null ||
      body.guestCount === ""
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        { status: 400 }
      );
    }

    // Validate field lengths
    if (
      name.length < 2 ||
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 20 ||
      eventType.length > 100 ||
      venue.length > 250 ||
      message.length > 2000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the length of your details.",
        },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Phone validation
    const phoneRegex = /^\+?[0-9\s-]{7,20}$/;

    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid phone number.",
        },
        { status: 400 }
      );
    }

    // Guest count validation
    if (
      !Number.isSafeInteger(guestCount) ||
      guestCount <= 0 ||
      guestCount > 2147483647
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid guest count.",
        },
        { status: 400 }
      );
    }

    // Event date validation
    if (Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid event date.",
        },
        { status: 400 }
      );
    }

    // Save quotation request
    await prisma.quote.create({
      data: {
        name,
        email,
        phone,
        eventType,
        guestCount,
        eventDate: parsedDate,
        venue,
        message: message || null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your catering inquiry has been submitted successfully.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Quote API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
