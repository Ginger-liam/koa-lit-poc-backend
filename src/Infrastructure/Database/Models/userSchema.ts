import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUserDocument extends Document {
  name: string;
  email: string;
  favorites: number[];
}

const userSchema = new Schema<IUserDocument>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  favorites: { type: [Number], required: true },
});

export const UserModel: Model<IUserDocument> = mongoose.model<IUserDocument>(
  "users",
  userSchema
);
