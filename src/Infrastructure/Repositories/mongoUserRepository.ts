import { User } from "../../DomainModel/user";
import { IUserRepository } from "../../DomainServices/IUserRepository";
import { UserModel } from "../Database/Models/userSchema";

export const MongoUserRepository: IUserRepository = {
  async getAll(): Promise<User[]> {
    const docs = await UserModel.find();
    return docs.map((d) => {
      return new User(d.id, d.name, d.email, d.favorites);
    });
  },

  async add(user: User): Promise<User> {
    const latest = await UserModel.findOne().sort({ id: -1 }).exec();
    const nextId =
      latest && typeof latest.get("id") === "number" ? latest.get("id") + 1 : 1;

    const created = new UserModel({
      id: nextId,
      name: user.name,
      email: user.email,
      favorites: user.favorites,
    });

    const saved = await created.save();
    const numericId = saved.get("id") as number | undefined;
    return new User(numericId, saved.name, saved.email, saved.favorites);
  },

  async getById(id: number): Promise<User | null> {
    const doc = await UserModel.findOne({ id }).exec();
    if (!doc) {
      return null;
    }
    // const numericId = doc.get("id") as number | undefined;
    return new User(id, doc.name, doc.email, doc.favorites);
  },

  async updateFavorites(id: number, favorites: string[]): Promise<User | null> {
    const updated = await UserModel.findOneAndUpdate(
      { id },
      { $set: { favorites } },
      { new: true }
    ).exec();

    if (!updated) {
      return null;
    }

    const numericId = updated.get("id") as number | undefined;
    return new User(numericId, updated.name, updated.email, updated.favorites);
  },
};
