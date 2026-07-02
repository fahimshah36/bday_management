import { IPerson } from "@/models/Person";

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export interface PersonWithMeta extends IPerson {
  _id: string;
  daysUntil: number;
  nextBirthday: Date;
  formattedDate: string;
  age?: number;
}

const AVATAR_COLORS = [
  "from-rose-400 to-pink-600",
  "from-violet-400 to-purple-600",
  "from-amber-400 to-orange-600",
  "from-cyan-400 to-blue-600",
  "from-emerald-400 to-teal-600",
  "from-fuchsia-400 to-pink-600",
  "from-indigo-400 to-violet-600",
  "from-lime-400 to-green-600",
];

export function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getNextBirthdayDate(day: number, month: number, from: Date = new Date()): Date {
  const year = from.getFullYear();
  let next = new Date(year, month - 1, day);

  if (next < new Date(from.getFullYear(), from.getMonth(), from.getDate())) {
    next = new Date(year + 1, month - 1, day);
  }

  return next;
}

function daysBetween(from: Date, to: Date): number {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const end = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

export function enrichPerson(
  person: IPerson & { _id: string },
  referenceDate: Date = new Date()
): PersonWithMeta {
  const nextBirthday = getNextBirthdayDate(person.day, person.month, referenceDate);
  const daysUntil = daysBetween(referenceDate, nextBirthday);

  return {
    _id: person._id,
    name: person.name,
    day: person.day,
    month: person.month,
    daysUntil,
    nextBirthday,
    formattedDate: `${MONTH_NAMES[person.month - 1]} ${person.day}`,
  };
}

export function sortByNextBirthday<T extends IPerson & { _id: string }>(
  people: T[],
  referenceDate: Date = new Date()
): PersonWithMeta[] {
  return people
    .map((p) => enrichPerson(p, referenceDate))
    .sort((a, b) => a.daysUntil - b.daysUntil);
}

export function formatCountdown(days: number): string {
  if (days === 0) return "Today!";
  if (days === 1) return "Tomorrow!";
  return `in ${days} days`;
}
