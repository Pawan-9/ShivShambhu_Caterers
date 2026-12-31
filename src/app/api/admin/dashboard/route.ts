
import { prisma } from "@/lib/prisma";
import { verifySessionToken } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    // Verify admin session independently
    const token = request.cookies.get("admin-session")?.value;
    const username = await verifySessionToken(token);

    if (!username) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const admin = await prisma.admin.findUnique({
      where: { username },
      select: { id: true },
    });

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    // Fetch contacts and quotations
    const [contacts, quotes] = await Promise.all([
      prisma.contact.findMany({
        orderBy: { createdAt: "desc" },
      }),

      prisma.quote.findMany({
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return NextResponse.json({
      success: true,
      totalContacts: contacts.length,
      totalQuotes: quotes.length,
      contacts,
      quotes,
    });
  } catch (error) {
    console.error("Admin Dashboard API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
