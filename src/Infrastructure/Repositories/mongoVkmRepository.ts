import { Vkm } from "../../DomainModel/vkm";
import { VkmModel } from "../Database/Models/vkmSchema";

export const MongoVkmRepository = {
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
};
