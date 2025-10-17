import { Vkm } from "../DomainModel/vkm";

export interface IVkmRepository {
  getAll(): Promise<Vkm[]>;
}
