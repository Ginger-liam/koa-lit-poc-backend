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
}
