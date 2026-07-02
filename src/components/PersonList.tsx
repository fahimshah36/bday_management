"use client";

import { useState } from "react";
import { Pencil, Trash2, Calendar } from "lucide-react";
import {
  PersonWithMeta,
  getAvatarColor,
  getInitials,
  formatCountdown,
} from "@/lib/birthday-utils";
import PersonForm, { PersonFormData } from "./PersonForm";

interface PersonListProps {
  people: PersonWithMeta[];
  onUpdate: (id: string, data: PersonFormData) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function PersonList({
  people,
  onUpdate,
  onDelete,
}: PersonListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete ${name}? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
    }
  }

  if (people.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/20 p-12 text-center">
        <Calendar className="mx-auto mb-3 h-10 w-10 text-violet-400/50" />
        <p className="text-violet-300">No birthdays yet. Add someone above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {people.map((person) =>
        editingId === person._id ? (
          <PersonForm
            key={person._id}
            initialData={{
              name: person.name,
              day: person.day,
              month: person.month,
            }}
            submitLabel="Save Changes"
            onSubmit={async (data) => {
              await onUpdate(person._id, data);
              setEditingId(null);
            }}
            onCancel={() => setEditingId(null)}
          />
        ) : (
          <div
            key={person._id}
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/8"
          >
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${getAvatarColor(person.name)} text-sm font-bold text-white`}
            >
              {getInitials(person.name)}
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-semibold capitalize text-white">
                {person.name}
              </p>
              <p className="text-sm text-violet-300">
                {person.formattedDate} · {formatCountdown(person.daysUntil)}
              </p>
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => setEditingId(person._id)}
                className="rounded-lg p-2 text-violet-300 transition-colors hover:bg-violet-500/20 hover:text-white"
                title="Edit"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDelete(person._id, person.name)}
                disabled={deletingId === person._id}
                className="rounded-lg p-2 text-red-400 transition-colors hover:bg-red-500/20 hover:text-red-300 disabled:opacity-50"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
