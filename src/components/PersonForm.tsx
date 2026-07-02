"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { MONTH_NAMES } from "@/lib/birthday-utils";

export interface PersonFormData {
  name: string;
  day: number;
  month: number;
}

interface PersonFormProps {
  onSubmit: (data: PersonFormData) => Promise<void>;
  initialData?: PersonFormData;
  submitLabel?: string;
  onCancel?: () => void;
}

const emptyForm: PersonFormData = { name: "", day: 1, month: 1 };

export default function PersonForm({
  onSubmit,
  initialData,
  submitLabel = "Add Person",
  onCancel,
}: PersonFormProps) {
  const [form, setForm] = useState<PersonFormData>(initialData ?? emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSubmit(form);
      if (!initialData) {
        setForm(emptyForm);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
    >
      <h3 className="mb-4 text-lg font-bold text-white">
        {initialData ? "Edit Person" : "Add New Person"}
      </h3>

      {error && (
        <div className="mb-4 rounded-lg bg-red-500/20 px-4 py-2 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-violet-300">
            Name
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Enter name"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-violet-400/50 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-violet-300">
            Day
          </label>
          <input
            type="number"
            required
            min={1}
            max={31}
            value={form.day}
            onChange={(e) =>
              setForm({ ...form, day: parseInt(e.target.value) || 1 })
            }
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-violet-300">
            Month
          </label>
          <select
            required
            value={form.month}
            onChange={(e) =>
              setForm({ ...form, month: parseInt(e.target.value) })
            }
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
          >
            {MONTH_NAMES.map((name, i) => (
              <option key={name} value={i + 1} className="bg-[#1a1030]">
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
          {loading ? "Saving..." : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-2 rounded-xl border border-white/10 px-6 py-2.5 text-sm font-medium text-violet-300 transition-colors hover:bg-white/10"
          >
            <X className="h-4 w-4" />
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
