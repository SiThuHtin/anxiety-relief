import mongoose, { Schema, Document } from "mongoose";

export interface ITechnique extends Document {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  instructions: string[];
  duration: string;
  difficulty: string;
  icon: string;
}

const TechniqueSchema = new Schema<ITechnique>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: {
    type: String,
    required: true,
    enum: ["breathing", "grounding", "pmr", "journaling", "meditation", "cbt"],
  },
  shortDescription: { type: String, required: true },
  instructions: [{ type: String }],
  duration: { type: String, required: true },
  difficulty: { type: String, enum: ["beginner", "intermediate"], default: "beginner" },
  icon: { type: String, required: true },
});

export default mongoose.models.Technique ||
  mongoose.model<ITechnique>("Technique", TechniqueSchema);
