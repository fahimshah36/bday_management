import { Cake, Gift, PartyPopper, Sparkles } from "lucide-react";
import {
  PersonWithMeta,
  formatCountdown,
  getAvatarColor,
  getInitials,
} from "@/lib/birthday-utils";

interface NextBirthdayHeroProps {
  person: PersonWithMeta;
}

export default function NextBirthdayHero({ person }: NextBirthdayHeroProps) {
  const isToday = person.daysUntil === 0;
  const avatarColor = getAvatarColor(person.name);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/30 via-fuchsia-600/20 to-amber-500/20 p-8 shadow-2xl shadow-violet-900/40 md:p-12">
      <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute right-12 top-8 text-amber-400/30">
        <Sparkles className="h-8 w-8" />
      </div>
      <div className="pointer-events-none absolute bottom-8 right-24 text-pink-400/30">
        <PartyPopper className="h-10 w-10" />
      </div>

      <div className="relative flex flex-col items-center gap-8 md:flex-row md:items-center">
        <div
          className={`flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${avatarColor} text-4xl font-bold text-white shadow-2xl ring-4 ring-white/20`}
        >
          {getInitials(person.name)}
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-violet-200 backdrop-blur-sm">
            <Cake className="h-4 w-4 text-amber-300" />
            {isToday ? "Birthday Today!" : "Next Birthday"}
          </div>

          <h2 className="mb-2 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            {isToday ? (
              <>
                It&apos;s{" "}
                <span className="bg-gradient-to-r from-amber-300 to-pink-300 bg-clip-text text-transparent">
                  {person.name}&apos;s
                </span>{" "}
                Birthday!
              </>
            ) : (
              <>
                Next up is{" "}
                <span className="bg-gradient-to-r from-amber-300 to-pink-300 bg-clip-text text-transparent">
                  {person.name}&apos;s
                </span>{" "}
                birthday
              </>
            )}
          </h2>

          <p className="mb-6 text-lg text-violet-200">
            {person.formattedDate}
            {!isToday && (
              <span className="ml-2 rounded-full bg-white/10 px-3 py-0.5 text-sm font-semibold text-amber-300">
                {formatCountdown(person.daysUntil)}
              </span>
            )}
          </p>

          {isToday ? (
            <div className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-lg font-bold text-white shadow-lg">
              <Gift className="h-5 w-5" />
              Time to celebrate!
            </div>
          ) : (
            <div className="flex items-center justify-center gap-6 md:justify-start">
              <CountdownUnit value={person.daysUntil} label="Days" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-white/10 px-6 py-4 backdrop-blur-sm">
      <span className="text-4xl font-extrabold text-white">{value}</span>
      <span className="text-xs font-medium uppercase tracking-wider text-violet-300">
        {label}
      </span>
    </div>
  );
}
