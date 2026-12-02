import { config } from "dotenv";

config({ path: ".env.local", override: true });

async function main() {
  const test = process.argv.includes("--test");
  const { sendTestReminder, sendTomorrowReminders } = await import(
    "../src/lib/reminders"
  );
  const mongoose = (await import("mongoose")).default;
  const result = test ? await sendTestReminder() : await sendTomorrowReminders();
  console.log(result);
  await mongoose.disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
