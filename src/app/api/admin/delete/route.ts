
import { prisma } from "@/lib/prisma";
import { verifySessionToken } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function DELETE(request: NextRequest) {
  try {
    // Verify signed admin session
    const token = request.cookies.get("admin-session")?.value;
    const username = await verifySessionToken(token);

    if (!username) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Confirm admin exists in database
    const admin = await prisma.admin.findUnique({
      where: { username },
      select: { id: true },
    });

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Validate request body
    const body = await request.json();
    const { type, id } = body;

    if (
      !["contact", "quote"].includes(type) ||
      !Number.isSafeInteger(id) ||
      id <= 0
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid request data" },
        { status: 400 }
      );
    }

    // Delete selected record
    if (type === "contact") {
      await prisma.contact.delete({
        where: { id },
      });
    } else {
      await prisma.quote.delete({
        where: { id },
      });
    }

    return NextResponse.json({
      success: true,
      message: "Record deleted successfully",
    });
  } catch (error) {
    console.error("Admin Delete API Error:", error);

    return NextResponse.json(
      { success: false, message: "Delete failed" },
      { status: 500 }
    );
  }
}
