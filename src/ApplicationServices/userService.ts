import { User } from "../DomainModel/user";
// DomainServices currently not implemented; perform minimal validation here.
import { userRepository } from "../Infrastructure/Repositories/userRepository";

export class UserService {
  async createUser(name: string, email: string) {
    const user = new User(undefined, name, email, []);
    // Minimal domain validation: ensure required fields are present
    if (!user.name || !user.email) {
      throw { status: 400, message: "User name and email are required" };
    }
    return await userRepository.add(user);
  }

  async listUsers() {
    return await userRepository.getAll();
  }
}
