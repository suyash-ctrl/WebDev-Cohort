# TypeScript Basics: Overview & In-Memory DB

A quick beginner-friendly walkthrough of how TypeScript adds static typing on top of JavaScript, using a small `memoryDB` class as a concrete example.

## Why TypeScript?

JavaScript is loosely typed, so bugs from unexpected types often only show up at runtime.

```js
// JavaScript: no type enforcement
function twoSum(a, b) {
  return a + b;
}

twoSum("2", 3); // "23" (string concatenation instead of addition)
```

TypeScript checks parameter and return types before execution:

```ts
// TypeScript: strict input and return types
function twoSum(a: number, b: number): number {
  return a + b;
}
```

## Core Concepts Covered

- **Type aliases (`type`)**: Name a reusable type, such as `type UserID = number`.
- **Interfaces (`interface`)**: Define the expected shape of an object (like columns in a table).
- **Optional properties (`?`)**: Mark a field as optional so callers can omit it (for example, `lname?: string`).
- **Utility types (`Omit<Type, Keys>`)**: Construct a new type by excluding specific properties. Multiple fields can be excluded with a union: `Omit<User, "id" | "contact">`.
- **Encapsulation in classes**: Use `private` fields and a `Map` to keep internal storage controlled behind methods.

## Example: `memoryDB`

```ts
export {};

type UserID = number;

interface User {
  id: UserID;
  fname: string;
  lname?: string;
  contact: {
    email: string;
    phn: string;
  };
  address: {
    street: string;
    pin: number;
    city: string;
  };
}

class MemoryDB {
  private db: Map<UserID, User> = new Map();

  public insertNewUser(data: User): void {
    if (this.db.has(data.id)) {
      throw new Error(`The user with id ${data.id} already exists`);
    }

    this.db.set(data.id, data);
    console.log(data);
  }

  public updateExistingUser(id: UserID, updateData: Omit<User, "id">): void {
    if (!this.db.has(id)) {
      throw new Error(`This id does not exist`);
    }

    // Spread copies fields from updateData; trailing `id` keeps the key consistent.
    this.db.set(id, { ...updateData, id });
  }
}

const myDB = new MemoryDB();

myDB.insertNewUser({
  id: 1,
  fname: "Suyu",
  contact: {
    email: "suyu@gmail.com",
    phn: "99819",
  },
  address: {
    street: "mainroad",
    pin: 92,
    city: "delhi",
  },
});
```

## Common Gotchas

- **Duplicate declarations (`TS2451`)**: Compiling a `.ts` file into a `.js` file in the same folder can cause TypeScript to see the same identifiers twice. Keep compiled output in a separate folder (e.g., `dist/`) and use module exports (`export {}`) when needed.
- **Full vs. partial updates**: `Omit<User, "id">` still requires every other field on `User`. For partial patches, combine `Partial<Omit<User, "id">>` with the existing record.