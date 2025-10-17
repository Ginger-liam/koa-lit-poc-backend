export class Vkm {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly shortdescription: string,
    public readonly description: string,
    public readonly content: string,
    public readonly studycredit: number,
    public readonly location: string,
    public readonly contact_id: number,
    public readonly level: string,
    public readonly learningoutcomes: string
  ) {}
}
