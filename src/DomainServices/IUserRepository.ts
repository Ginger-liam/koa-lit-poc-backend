import { User } from "../DomainModel/user";

export interface IUserRepository {
  add(user: User): Promise<User>;
  getAll(): Promise<User[]>;
}
