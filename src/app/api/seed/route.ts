import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Person from "@/models/Person";
import { INITIAL_BIRTHDAYS } from "@/lib/seed-data";

export async function POST() {
  try {
    const seedSecret = process.env.SEED_SECRET;
    if (!seedSecret) {
      return NextResponse.json(
        { success: false, error: "SEED_SECRET is not configured" },
        { status: 500 }
      );
    }

    await connectDB();

    const existing = await Person.countDocuments();
    if (existing > 0) {
      return NextResponse.json({
        success: true,
        message: `Database already has ${existing} people. Skipping seed.`,
        count: existing,
      });
    }

    const created = await Person.insertMany(INITIAL_BIRTHDAYS);
    return NextResponse.json({
      success: true,
      message: `Seeded ${created.length} birthdays successfully`,
      count: created.length,
    });
  } catch (error) {
    console.error("POST /api/seed error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to seed database" },
      { status: 500 }
    );
  }
}
