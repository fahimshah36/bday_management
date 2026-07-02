import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPerson {
  name: string;
  day: number;
  month: number;
}

export interface PersonDocument extends IPerson, Document {}

const PersonSchema = new Schema<PersonDocument>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    day: {
      type: Number,
      required: [true, "Day is required"],
      min: [1, "Day must be between 1 and 31"],
      max: [31, "Day must be between 1 and 31"],
    },
    month: {
      type: Number,
      required: [true, "Month is required"],
      min: [1, "Month must be between 1 and 12"],
      max: [12, "Month must be between 1 and 12"],
    },
  },
  { timestamps: true }
);

PersonSchema.index({ name: 1 }, { unique: true });

const Person: Model<PersonDocument> =
  mongoose.models.Person ??
  mongoose.model<PersonDocument>("Person", PersonSchema);

export default Person;
