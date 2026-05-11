import { User, UserRepository,UserId, UserName, UserEmail, UserCreatedAt } from '@domain/models';

export class UserCreate {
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

    return this.repository.create(user);
  }
}
