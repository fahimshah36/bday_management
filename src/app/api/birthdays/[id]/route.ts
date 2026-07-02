import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Person from "@/models/Person";
import { enrichPerson } from "@/lib/birthday-utils";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    await connectDB();
    const { id } = await context.params;
    const person = await Person.findById(id);

    if (!person) {
      return NextResponse.json(
        { success: false, error: "Person not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: enrichPerson({
        _id: String(person._id),
        name: person.name,
        day: person.day,
        month: person.month,
      }),
    });
  } catch (error) {
    console.error("GET /api/birthdays/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch person" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    await connectDB();
    const { id } = await context.params;
    const body = await request.json();
    const { name, day, month } = body;

    const person = await Person.findByIdAndUpdate(
      id,
      {
        ...(name !== undefined && { name: String(name).trim() }),
        ...(day !== undefined && { day: Number(day) }),
        ...(month !== undefined && { month: Number(month) }),
      },
      { new: true, runValidators: true }
    );

    if (!person) {
      return NextResponse.json(
        { success: false, error: "Person not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: person });
  } catch (error: unknown) {
    console.error("PUT /api/birthdays/[id] error:", error);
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
      { success: false, error: "Failed to update person" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    await connectDB();
    const { id } = await context.params;
    const person = await Person.findByIdAndDelete(id);

    if (!person) {
      return NextResponse.json(
        { success: false, error: "Person not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: person });
  } catch (error) {
    console.error("DELETE /api/birthdays/[id] error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete person" },
      { status: 500 }
    );
  }
}
