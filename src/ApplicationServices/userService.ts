import { User } from "../DomainModel/user";
// DomainServices currently not implemented; perform minimal validation here.
import { IUserRepository } from "../DomainServices/IUserRepository";

export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}

  async createUser(name: string, email: string) {
    const user = new User(undefined, name, email, []);
    // Minimal domain validation: ensure required fields are present
    if (!user.name || !user.email) {
      throw { status: 400, message: "User name and email are required" };
    }
    return await this.userRepository.add(user);
  }

  async listUsers() {
    return await this.userRepository.getAll();
  }

  async getUserById(id: number) {
    if (id === undefined || id === null || Number.isNaN(id)) {
      throw { status: 400, message: "User id is required" };
    }

    const user = await this.userRepository.getById(id);
    if (!user) {
      throw { status: 404, message: "User not found" };
    }

    return user;
  }

  async updateUserFavorites(id: number, favorites: string[]) {
    if (id === undefined || id === null || Number.isNaN(id)) {
      throw { status: 400, message: "User id is required" };
    }

    if (!Array.isArray(favorites)) {
      throw { status: 400, message: "Favorites must be an array of strings" };
    }

    const normalizedFavorites = favorites.map((value) =>
      typeof value === "string" ? value.trim() : value
    );

    const hasInvalid = normalizedFavorites.some(
      (value) => typeof value !== "string" || value.length === 0
    );

    if (hasInvalid) {
      throw {
        status: 400,
        message: "Favorites must contain only non-empty strings",
      };
    }

    const user = await this.userRepository.updateFavorites(
      id,
      normalizedFavorites
    );

    if (!user) {
      throw { status: 404, message: "User not found" };
    }

    return user;
  }
}
