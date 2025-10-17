import { IVkmRepository } from "../DomainServices/IVkmRepository";
// DomainServices currently not implemented; perform minimal validation here.

export class VkmService {
  constructor(private readonly vkmRepository: IVkmRepository) {}
  async listUsers() {
    return await this.vkmRepository.getAll();
  }
}
