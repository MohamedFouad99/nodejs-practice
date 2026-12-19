# Part 2: Mapping the ERD to a relational schema

![Relational schema](schema.svg)

## Schema

<pre>
Users      (<u>id</u>, email (UQ), firstName, lastName, role, password)
UserPhones (<u>userId</u> → Users.id, <u>phone</u>)
Products   (<u>id</u>, name, price, stock, isDeleted, userId → Users.id)
</pre>

The SQL is in [`schema.sql`](schema.sql).

## Mapping steps

| ERD element | Rule | Result |
|-------------|------|--------|
| Strong entity **User** | Each strong entity becomes a table; its key becomes the primary key. | `Users` with PK `id` |
| Underlined **email** | A second key becomes a candidate key. | `email` is `UNIQUE` |
| Composite **userName** (firstName, lastName) | Keep only the simple parts as columns. | `firstName`, `lastName` |
| Multi-valued **phone** (double oval) | Gets its own table: the owner's key plus the value, both in the primary key. | `UserPhones(userId, phone)` |
| Strong entity **Product** | Becomes a table with PK `id`. | `Products` |
| Relationship **Own** (1 : N) | Put the "1" side's key as a foreign key in the "N" side. No extra table. | `Products.userId → Users.id` |

## Same schema in Mermaid

```mermaid
erDiagram
    Users {
        int id PK
        varchar email UK
        varchar firstName
        varchar lastName
        enum role
        varchar password
    }
    UserPhones {
        int userId PK, FK
        varchar phone PK
    }
    Products {
        int id PK
        varchar name
        decimal price
        int stock
        boolean isDeleted
        int userId FK
    }

    Users ||--o{ UserPhones : has
    Users |o--o{ Products : owns
```
