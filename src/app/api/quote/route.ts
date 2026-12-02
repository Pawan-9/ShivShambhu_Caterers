import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const {
      name,
      email,
      phone,
      eventType,
      guestCount,
      eventDate,
      venue,
      message,
    } = await req.json();

    if (!name || !phone || !eventType) {
      return NextResponse.json(
        {
          success: false,
          message: "Required fields are missing.",
        },
        { status: 400 }
      );
    }

    const quote = await prisma.quote.create({
      data: {
        name,
        email,
        phone,
        eventType,
        guestCount,
        eventDate: new Date(eventDate),
        venue,
        message,
      },
    });

    return NextResponse.json({
      success: true,
      quote,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}
