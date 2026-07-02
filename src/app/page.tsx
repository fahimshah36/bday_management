import { connectDB } from "@/lib/mongodb";
import Person from "@/models/Person";
import { sortByNextBirthday } from "@/lib/birthday-utils";
import Header from "@/components/Header";
import NextBirthdayHero from "@/components/NextBirthdayHero";
import BirthdayCard from "@/components/BirthdayCard";
import { Cake, PartyPopper, Users, CalendarDays } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getBirthdays() {
  try {
    await connectDB();
    const people = await Person.find().lean();
    return sortByNextBirthday(
      people.map((p) => ({
        _id: String(p._id),
        name: p.name,
        day: p.day,
        month: p.month,
      }))
    );
  } catch (error) {
    console.error("Failed to fetch birthdays:", error);
    return null;
  }
}

export default async function HomePage() {
  const birthdays = await getBirthdays();
  const nextPerson = birthdays?.[0];
  const upcoming = birthdays?.slice(1) ?? [];

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* Title section */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-200">
            <PartyPopper className="h-4 w-4 text-amber-300" />
            Sicunet Birthday Management
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Never Miss a{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-400 bg-clip-text text-transparent">
              Celebration
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-violet-300">
            Keep track of every team member&apos;s special day and celebrate
            together.
          </p>
        </div>

        {birthdays === null ? (
          <div className="rounded-3xl border border-red-400/30 bg-red-500/10 p-10 text-center">
            <Cake className="mx-auto mb-4 h-12 w-12 text-red-400" />
            <h2 className="text-xl font-bold text-white">
              Database Connection Error
            </h2>
            <p className="mt-2 text-red-300">
              Could not connect to MongoDB. Make sure MONGODB_URI is set in your
              .env.local file.
            </p>
          </div>
        ) : birthdays.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/20 p-16 text-center">
            <Users className="mx-auto mb-4 h-12 w-12 text-violet-400/50" />
            <h2 className="text-xl font-bold text-white">No birthdays yet</h2>
            <p className="mt-2 text-violet-300">
              Add team members or seed the database to get started.
            </p>
            <Link
              href="/manage"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 font-semibold text-white shadow-lg"
            >
              <CalendarDays className="h-4 w-4" />
              Go to Manage
            </Link>
          </div>
        ) : (
          <>
            {nextPerson && (
              <div className="mb-12">
                <NextBirthdayHero person={nextPerson} />
              </div>
            )}

            {/* Stats row */}
            <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3">
              <StatCard
                icon={<Users className="h-5 w-5" />}
                label="Total People"
                value={birthdays.length}
                color="from-violet-500 to-purple-600"
              />
              <StatCard
                icon={<CalendarDays className="h-5 w-5" />}
                label="This Month"
                value={
                  birthdays.filter(
                    (p) => p.month === new Date().getMonth() + 1
                  ).length
                }
                color="from-fuchsia-500 to-pink-600"
              />
              <StatCard
                icon={<Cake className="h-5 w-5" />}
                label="Next 30 Days"
                value={birthdays.filter((p) => p.daysUntil <= 30).length}
                color="from-amber-500 to-orange-600"
              />
            </div>

            {/* Upcoming grid */}
            {upcoming.length > 0 && (
              <section>
                <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-white">
                  <CalendarDays className="h-6 w-6 text-violet-400" />
                  Coming Up
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {upcoming.map((person, i) => (
                    <BirthdayCard
                      key={person._id}
                      person={person}
                      rank={i + 2}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <footer className="mt-16 border-t border-white/10 py-8 text-center text-sm text-violet-400/60">
        Sicunet Birthday Management &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div
        className={`mb-3 inline-flex rounded-lg bg-gradient-to-br ${color} p-2 text-white shadow-md`}
      >
        {icon}
      </div>
      <p className="text-3xl font-extrabold text-white">{value}</p>
      <p className="text-sm text-violet-300">{label}</p>
    </div>
  );
}
