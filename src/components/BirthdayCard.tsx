import { Calendar, Gift } from "lucide-react";
import {
  PersonWithMeta,
  formatCountdown,
  getAvatarColor,
  getInitials,
} from "@/lib/birthday-utils";

interface BirthdayCardProps {
  person: PersonWithMeta;
  rank?: number;
  featured?: boolean;
}

export default function BirthdayCard({
  person,
  rank,
  featured = false,
}: BirthdayCardProps) {
  const avatarColor = getAvatarColor(person.name);
  const isToday = person.daysUntil === 0;
  const isSoon = person.daysUntil <= 7;

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        featured
          ? "border-amber-400/40 bg-gradient-to-br from-amber-500/10 to-orange-500/10 shadow-lg shadow-amber-500/10"
          : "border-white/10 bg-white/5 hover:border-violet-400/30 hover:shadow-violet-500/10"
      }`}
    >
      {rank !== undefined && (
        <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-violet-300">
          #{rank}
        </div>
      )}

      <div className="p-5">
        <div className="mb-4 flex items-center gap-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${avatarColor} text-lg font-bold text-white shadow-md transition-transform group-hover:scale-110`}
          >
            {getInitials(person.name)}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-bold text-white capitalize">
              {person.name}
            </h3>
            <div className="flex items-center gap-1.5 text-sm text-violet-300">
              <Calendar className="h-3.5 w-3.5 shrink-0" />
              {person.formattedDate}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              isToday
                ? "bg-amber-400/20 text-amber-300"
                : isSoon
                  ? "bg-fuchsia-400/20 text-fuchsia-300"
                  : "bg-white/10 text-violet-300"
            }`}
          >
            {isToday && <Gift className="h-3 w-3" />}
            {formatCountdown(person.daysUntil)}
          </span>
        </div>
      </div>

      <div
        className={`h-1 w-full bg-gradient-to-r ${avatarColor} opacity-60`}
      />
    </div>
  );
}
