export class User {
  constructor(
    public id: number | undefined,
    public name: string,
    public email: string,
    public favorites: string[]
  ) {}
}
