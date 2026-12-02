export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startBirthdayReminderScheduler } = await import(
      "@/lib/reminder-scheduler"
    );
    startBirthdayReminderScheduler();
  }
}
