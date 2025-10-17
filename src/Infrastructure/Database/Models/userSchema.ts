import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUserDocument extends Document {
  id: number;
  name: string;
  email: string;
  favorites: string[];
}

const userSchema = new Schema<IUserDocument>({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  favorites: { type: [String], required: true },
});

export const UserModel: Model<IUserDocument> = mongoose.model<IUserDocument>(
  "users",
  userSchema
);
