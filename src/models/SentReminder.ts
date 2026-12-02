import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface ISentReminder {
  personId: Types.ObjectId;
  birthdayKey: string;
  sentTo: string;
  sentAt: Date;
}

export interface SentReminderDocument extends ISentReminder, Document {}

const SentReminderSchema = new Schema<SentReminderDocument>({
  personId: {
    type: Schema.Types.ObjectId,
    ref: "Person",
    required: true,
  },
  birthdayKey: {
    type: String,
    required: true,
  },
  sentTo: {
    type: String,
    required: true,
  },
  sentAt: {
    type: Date,
    default: Date.now,
  },
});

SentReminderSchema.index({ personId: 1, birthdayKey: 1 }, { unique: true });

const SentReminder: Model<SentReminderDocument> =
  mongoose.models.SentReminder ??
  mongoose.model<SentReminderDocument>("SentReminder", SentReminderSchema);

export default SentReminder;
