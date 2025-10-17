import { User } from "../../DomainModel/user";
import { UserModel } from "../Database/Models/userSchema";

export const MongoUserRepository = {
  async getAll(): Promise<User[]> {
    const docs = await UserModel.find();
    return docs.map((d) => new User(d.id, d.name, d.email, d.favorites));
  },

  async add(user: User): Promise<User> {
    const created = new UserModel({
      name: user.name,
      email: user.email,
      favorites: user.favorites,
    });

    const saved = await created.save();
    return new User(saved.id, saved.name, saved.email, saved.favorites);
  },
};
