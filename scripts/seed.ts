import { config } from "dotenv";

config({ path: ".env.local", override: true });

async function seed() {
  const mongoose = (await import("mongoose")).default;
  const { connectDB } = await import("../src/lib/mongodb");
  const { default: Person } = await import("../src/models/Person");
  const { INITIAL_BIRTHDAYS } = await import("../src/lib/seed-data");
  if (!process.env.MONGODB_URI) {
    console.error(
      "MONGODB_URI is not set. Copy .env.example to .env.local and fill it in."
    );
    process.exit(1);
  }

  console.log("Connecting to:", process.env.MONGODB_URI.replace(/\/\/.*@/, "//***@"));

  await connectDB();

  const existing = await Person.countDocuments();
  if (existing > 0) {
    console.log(
      `Database already has ${existing} people. Clearing and re-seeding...`
    );
    await Person.deleteMany({});
  }

  const created = await Person.insertMany(INITIAL_BIRTHDAYS);
  console.log(`Seeded ${created.length} birthdays:`);
  created.forEach((p) => {
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    console.log(`  - ${p.name}: ${p.day} ${months[p.month - 1]}`);
  });

  await mongoose.disconnect();
  console.log("Done!");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
