import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Person from "@/models/Person";
import { sortByNextBirthday } from "@/lib/birthday-utils";

export async function GET() {
  try {
    await connectDB();
    const people = await Person.find().sort({ name: 1 });
    const sorted = sortByNextBirthday(
      people.map((p) => ({
        _id: String(p._id),
        name: p.name,
        day: p.day,
        month: p.month,
      }))
    );
    return NextResponse.json({ success: true, data: sorted });
  } catch (error) {
    console.error("GET /api/birthdays error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch birthdays" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { name, day, month } = body;

    if (!name || !day || !month) {
      return NextResponse.json(
        { success: false, error: "Name, day, and month are required" },
        { status: 400 }
      );
    }

    const person = await Person.create({
      name: String(name).trim(),
      day: Number(day),
      month: Number(month),
    });

    return NextResponse.json(
      { success: true, data: person },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("POST /api/birthdays error:", error);
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        { success: false, error: "A person with this name already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { success: false, error: "Failed to create person" },
      { status: 500 }
    );
  }
}
