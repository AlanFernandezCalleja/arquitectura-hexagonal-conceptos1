# Arquitectura Hexagonal

Minimal TypeScript example of a hexagonal architecture domain layer. The current
code focuses on a `User` aggregate and its value objects, plus a repository
interface that acts as a port.

## Structure

- `User/domain/User.ts`: User aggregate root.
- `User/domain/UserId.ts`: UserId value object with length validation.
- `User/domain/UserName.ts`: UserName value object with length validation.
- `User/domain/UserEmail.ts`: UserEmail value object with basic email checks.
- `User/domain/UserCreatedAt.ts`: UserCreatedAt value object ensuring past dates.
- `User/domain/UserRepository.ts`: repository interface (port).

## Domain model

- Value objects validate their input in the constructor and throw errors when
  invalid.
- The aggregate exposes a `nameAndEmail()` helper for convenience.

## Example usage

```ts
import { User } from "./User/domain/User";
import { UserId } from "./User/domain/UserId";
import { UserName } from "./User/domain/UserName";
import { UserEmail } from "./User/domain/UserEmail";
import { UserCreatedAt } from "./User/domain/UserCreatedAt";

const user = new User(
  new UserId("user-12345"),
  new UserName("Ada"),
  new UserEmail("ada@example.com"),
  new UserCreatedAt(new Date("2020-01-01"))
);

console.log(user.nameAndEmail());
```

## Notes

This repository currently includes only the domain layer. Application and
infrastructure adapters can be added later to complete the hexagonal setup.
