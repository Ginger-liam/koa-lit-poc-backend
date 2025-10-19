import { Vkm } from "../../DomainModel/vkm";
import { VkmModel } from "../Database/Models/vkmSchema";
import { IVkmRepository } from "../../DomainServices/IVkmRepository";

export const MongoVkmRepository: IVkmRepository = {
  async getAll(): Promise<Vkm[]> {
    const docs = await VkmModel.find();
    return docs.map(
      (d) =>
        new Vkm(
          d.id,
          d.name,
          d.shortdescription,
          d.description,
          d.content,
          d.studycredit,
          d.location,
          d.contact_id,
          d.level,
          d.learningoutcomes
        )
    );
  },

  async add(vkm: Vkm): Promise<Vkm> {
    const created = new VkmModel({
      name: vkm.name,
      shortdescription: vkm.shortdescription,
      description: vkm.description,
      content: vkm.content,
      studycredit: vkm.studycredit,
      location: vkm.location,
      contact_id: vkm.contact_id,
      level: vkm.level,
      learningoutcomes: vkm.learningoutcomes,
    });

    const saved = await created.save();
    return new Vkm(
      saved.id,
      saved.name,
      saved.shortdescription,
      saved.description,
      saved.content,
      saved.studycredit,
      saved.location,
      saved.contact_id,
      saved.level,
      saved.learningoutcomes
    );
  },
};
