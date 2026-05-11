import { User, UserCreatedAt, UserEmail, UserId, UserRepository, UserName } from '@domain/models'


export class UserEdit {
  constructor(private repository: UserRepository) {}

  async run(
    id: string,
    name: string,
    email: string,
    createdAt: Date
  ): Promise<void> {
    const user = new User(
      new UserId(id),
      new UserName(name),
      new UserEmail(email),
      new UserCreatedAt(createdAt)
    );

    return this.repository.edit(user);
  }
}
