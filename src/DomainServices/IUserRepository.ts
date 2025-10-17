import { User } from "../DomainModel/user";

export interface IUserRepository {
  add(user: User): Promise<User>;
  getAll(): Promise<User[]>;
  getById(id: number): Promise<User | null>;
  updateFavorites(id: number, favorites: string[]): Promise<User | null>;
}
