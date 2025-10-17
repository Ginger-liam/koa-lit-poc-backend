import mongoose, { Schema, Document, Model } from "mongoose";

export interface IVkmDocument extends Document {
  name: string;
  shortdescription: string;
  description: string;
  content: string;
  studycredit: number;
  location: string;
  contact_id: number;
  level: string;
  learningoutcomes: string;
}

const vkmSchema = new Schema<IVkmDocument>({
  name: { type: String, required: true },
  shortdescription: { type: String, required: false },
  description: { type: String, required: true },
  content: { type: String, required: false },
  studycredit: { type: Number, required: true },
  location: { type: String, required: true },
  contact_id: { type: Number, required: false },
  level: { type: String, required: true },
  learningoutcomes: { type: String, required: true },
});

export const VkmModel: Model<IVkmDocument> = mongoose.model<IVkmDocument>(
  "vkms",
  vkmSchema
);
