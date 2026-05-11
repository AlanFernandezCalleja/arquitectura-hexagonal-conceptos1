import {UserRepository,User, UserId, UserNotFoundError} from '@domain/models'

export class UserGetOneById {
  constructor(private repository: UserRepository) {}

  async run(id: string): Promise<User> {
    const user = await this.repository.getOneById(new UserId(id));

    if (!user) throw new UserNotFoundError("User not found"); // retorna 404

    return user;
  }
}
