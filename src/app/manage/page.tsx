"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import Header from "@/components/Header";
import PersonForm, { PersonFormData } from "@/components/PersonForm";
import PersonList from "@/components/PersonList";
import { PersonWithMeta } from "@/lib/birthday-utils";

export default function ManagePage() {
  const [people, setPeople] = useState<PersonWithMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPeople = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/birthdays");
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      setPeople(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPeople();
  }, [fetchPeople]);

  async function handleAdd(data: PersonFormData) {
    const res = await fetch("/api/birthdays", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    await fetchPeople();
  }

  async function handleUpdate(id: string, data: PersonFormData) {
    const res = await fetch(`/api/birthdays/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    await fetchPeople();
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/birthdays/${id}`, { method: "DELETE" });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    await fetchPeople();
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-3xl px-6 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-white">
              Manage Birthdays
            </h1>
            <p className="mt-1 text-violet-300">
              Add, edit, or remove team members
            </p>
          </div>
          <button
            onClick={fetchPeople}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-violet-300 transition-colors hover:bg-white/10 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-500/20 px-4 py-3 text-red-300">
            {error}
          </div>
        )}

        <div className="mb-8">
          <PersonForm onSubmit={handleAdd} />
        </div>

        <div>
          <h2 className="mb-4 text-lg font-bold text-white">
            All People ({people.length})
          </h2>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-20 animate-pulse rounded-2xl bg-white/5"
                />
              ))}
            </div>
          ) : (
            <PersonList
              people={people}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>
    </div>
  );
}
