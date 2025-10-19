import { IVkmRepository } from "../DomainServices/IVkmRepository";
// DomainServices currently not implemented; perform minimal validation here.

export class VkmService {
  constructor(private readonly vkmRepository: IVkmRepository) {}
  async listUsers() {
    return await this.vkmRepository.getAll();
  }

  async createVkm(input: {
    name: string;
    shortdescription?: string;
    description: string;
    content?: string;
    studycredit: number;
    location: string;
    contact_id?: number;
    level: string;
    learningoutcomes: string;
  }) {
    // Minimal validation
    if (
      !input.name ||
      !input.description ||
      !input.level ||
      !input.learningoutcomes
    ) {
      throw { status: 400, message: "Missing required fields" };
    }

    const vkm = new (require("../DomainModel/vkm").Vkm)(
      undefined,
      input.name,
      input.shortdescription ?? "",
      input.description,
      input.content ?? "",
      Number(input.studycredit),
      input.location,
      input.contact_id ?? 0,
      input.level,
      input.learningoutcomes
    );

    return await this.vkmRepository.add(vkm);
  }
}
