import {UserRepository, User, UserId} from "@domain/models";

export class InMemoryUserRepository implements UserRepository {
  private users: User[] = [];

  async create(user: User): Promise<void> {
    this.users.push(user);
  }

  async getAll(): Promise<User[]> {
    return this.users;
  }

  async getOneById(id: UserId): Promise<User | null> {
    return this.users.find((user) => user.id.value === id.value) || null;
  }

  async edit(user: User): Promise<void> {
    const index = this.users.findIndex((u) => u.id.value == user.id.value);
    this.users[index] = user;
  }

  async delete(id: UserId): Promise<void> {
    console.log('ID a eliminar:', id.value);
    console.log('Usuarios antes:', this.users.map(u => u.id.value));
    this.users = this.users.filter((user) => user.id.value !== id.value);
  }
}
