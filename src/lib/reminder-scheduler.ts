import { sendTomorrowReminders } from "@/lib/reminders";

declare global {
  var reminderSchedulerStarted: boolean | undefined;
}

const HOUR = 60 * 60 * 1000;

async function runReminderCheck() {
  try {
    const result = await sendTomorrowReminders();
    if (result.sent) {
      console.log(
        `Birthday reminder sent to ${result.to}: ${result.people.join(", ")}`
      );
    }
  } catch (error) {
    console.error("Birthday reminder check failed:", error);
  }
}

export function startBirthdayReminderScheduler() {
  if (global.reminderSchedulerStarted) return;
  global.reminderSchedulerStarted = true;

  setTimeout(runReminderCheck, 15_000);
  setInterval(runReminderCheck, HOUR);
}
