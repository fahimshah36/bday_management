import { connectDB } from "@/lib/mongodb";
import { MONTH_NAMES } from "@/lib/birthday-utils";
import Person from "@/models/Person";
import SentReminder from "@/models/SentReminder";
import { getNotifyEmail, isMailConfigured, sendMail } from "@/lib/mail";

export interface CalendarDate {
  year: number;
  month: number;
  day: number;
}

export function getCalendarDate(timeZone: string, dayOffset = 0): CalendarDate {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const read = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);

  const today = new Date(Date.UTC(read("year"), read("month") - 1, read("day")));
  today.setUTCDate(today.getUTCDate() + dayOffset);

  return {
    year: today.getUTCFullYear(),
    month: today.getUTCMonth() + 1,
    day: today.getUTCDate(),
  };
}

function birthdayKey(date: CalendarDate) {
  const month = String(date.month).padStart(2, "0");
  const day = String(date.day).padStart(2, "0");
  return `${date.year}-${month}-${day}`;
}

function displayName(name: string) {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export async function sendTomorrowReminders() {
  const timeZone = process.env.REMINDER_TIMEZONE || "Asia/Dhaka";
  const tomorrow = getCalendarDate(timeZone, 1);
  const key = birthdayKey(tomorrow);
  const to = getNotifyEmail();

  await connectDB();

  const people = await Person.find({
    day: tomorrow.day,
    month: tomorrow.month,
  }).sort({ name: 1 });

  if (people.length === 0) {
    return {
      sent: false,
      reason: "no-birthdays-tomorrow",
      tomorrow,
      people: [] as string[],
    };
  }

  const pending = [];
  for (const person of people) {
    const alreadySent = await SentReminder.exists({
      personId: person._id,
      birthdayKey: key,
    });
    if (!alreadySent) pending.push(person);
  }

  if (pending.length === 0) {
    return {
      sent: false,
      reason: "already-sent",
      tomorrow,
      people: people.map((person) => person.name),
    };
  }

  if (!isMailConfigured()) {
    return {
      sent: false,
      reason: "email-not-configured",
      tomorrow,
      people: pending.map((person) => person.name),
    };
  }

  const names = pending.map((person) => displayName(person.name));
  const dateLabel = `${MONTH_NAMES[tomorrow.month - 1]} ${tomorrow.day}`;
  const subject =
    names.length === 1
      ? `Birthday tomorrow: ${names[0]}`
      : `Birthdays tomorrow: ${names.join(", ")}`;

  const list = pending
    .map(
      (person) =>
        `${displayName(person.name)} — ${MONTH_NAMES[person.month - 1]} ${person.day}`
    )
    .join("\n");

  const htmlItems = pending
    .map(
      (person) =>
        `<li><strong>${displayName(person.name)}</strong> — ${MONTH_NAMES[person.month - 1]} ${person.day}</li>`
    )
    .join("");

  await sendMail({
    to,
    subject,
    text: `Sicunet Birthday Management\n\nTomorrow (${dateLabel}) is a birthday:\n\n${list}\n`,
    html: `
      <div style="font-family:Segoe UI,sans-serif;color:#1a1030;max-width:520px">
        <p style="margin:0 0 8px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7c3aed">Sicunet Birthday Management</p>
        <h1 style="margin:0 0 12px;font-size:24px">Birthday tomorrow</h1>
        <p style="margin:0 0 16px">Tomorrow is <strong>${dateLabel}</strong>. Don't forget:</p>
        <ul style="margin:0;padding-left:18px;line-height:1.7">${htmlItems}</ul>
      </div>
    `,
  });

  await SentReminder.insertMany(
    pending.map((person) => ({
      personId: person._id,
      birthdayKey: key,
      sentTo: to,
    }))
  );

  return {
    sent: true,
    to,
    tomorrow,
    people: names,
  };
}

export async function sendTestReminder() {
  const timeZone = process.env.REMINDER_TIMEZONE || "Asia/Dhaka";
  const today = getCalendarDate(timeZone, 0);
  const to = getNotifyEmail();

  await connectDB();

  const people = await Person.find().sort({ month: 1, day: 1, name: 1 });
  const upcoming =
    people.find(
      (person) =>
        person.month > today.month ||
        (person.month === today.month && person.day >= today.day)
    ) ?? people[0];

  if (!upcoming) {
    throw new Error("No people in the database to use for a test email");
  }

  const name = displayName(upcoming.name);
  const dateLabel = `${MONTH_NAMES[upcoming.month - 1]} ${upcoming.day}`;

  await sendMail({
    to,
    subject: `Test: Birthday tomorrow: ${name}`,
    text: `Sicunet Birthday Management\n\nThis is a test email.\n\nTomorrow is ${name}'s birthday (${dateLabel}).\n`,
    html: `
      <div style="font-family:Segoe UI,sans-serif;color:#1a1030;max-width:520px">
        <p style="margin:0 0 8px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7c3aed">Sicunet Birthday Management</p>
        <p style="margin:0 0 12px;display:inline-block;background:#f5f3ff;color:#6d28d9;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:700">TEST EMAIL</p>
        <h1 style="margin:0 0 12px;font-size:24px">Birthday tomorrow</h1>
        <p style="margin:0 0 16px">Tomorrow is <strong>${name}'s</strong> birthday (${dateLabel}).</p>
        <p style="margin:0;color:#6b7280;font-size:13px">This is a test. The real reminder is sent only on the day before a birthday.</p>
      </div>
    `,
  });

  return { sent: true, test: true, to, person: name, birthday: dateLabel };
}
