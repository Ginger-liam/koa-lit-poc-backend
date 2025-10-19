import { Vkm } from "../DomainModel/vkm";

export interface IVkmRepository {
  getAll(): Promise<Vkm[]>;
  add(vkm: Vkm): Promise<Vkm>;
}
