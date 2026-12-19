<div align="center">

# 🟢 Node.js Practice

**Node.js and JavaScript assignments, from language basics and Node internals to REST APIs built on the core `http` module, on Express.js, and on MySQL.**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)

</div>

---

## 📚 Contents

- [📁 Project structure](#-project-structure)
- [🧩 Assignment 1: JavaScript fundamentals](#-assignment-1-javascript-fundamentals)
- [⚙️ Assignment 2: Node.js core modules and an HTTP API](#️-assignment-2-nodejs-core-modules-and-an-http-api)
- [🚂 Assignment 3: Node internals and an Express CRUD API](#-assignment-3-node-internals-and-an-express-crud-api)
- [🐬 Assignment 4: ERD, schema mapping and a MySQL REST API](#-assignment-4-erd-schema-mapping-and-a-mysql-rest-api)
- [🚀 Getting started](#-getting-started)
- [🧪 Testing the API](#-testing-the-api)

---

## 📁 Project structure

```text
nodejs-practice/
├── 📂 assignment1/
│   ├── index.js        # 15 coding questions + 5 essay questions
│   └── bonus.js        # 🏆 LeetCode: Counter II
├── 📂 assignment2/
│   ├── part1/
│   │   └── index.js    # 20 questions on path, fs, events, os, streams, zlib
│   ├── part2/
│   │   ├── server.js   # 🌐 CRUD API on the http module
│   │   └── users.json  # 💾 File-based "database"
│   └── bonus.js        # 🏆 LeetCode: Kth Missing Positive Number
├── 📂 assignment3/
│   ├── part1/
│   │   └── answers.md  # 6 questions on Node internals
│   ├── part2/
│   │   ├── server.js   # 🚂 CRUD API on Express 5
│   │   └── users.json  # 💾 File-based "database"
│   └── bonus.js        # 🏆 LeetCode: Longest Common Prefix
├── 📂 assignment4/
│   ├── part1/          # 🗺️ ERD for Musicana Records (erd.md, erd.svg)
│   ├── part2/          # 🧱 ERD → relational schema (schema.md, schema.svg, schema.sql)
│   ├── part3/
│   │   ├── src/        # 🐬 Retail store API on Express 5 + mysql2
│   │   ├── sql/        # 📜 All queries + the store_manager script
│   │   └── postman_collection.json
│   └── bonus.txt       # 🏆 LeetCode 1581 (SQL)
└── package.json
```

---

## 🧩 Assignment 1: JavaScript fundamentals

📄 [`assignment1/index.js`](assignment1/index.js)

### ✍️ Part 1: Coding questions

| # | Topic | # | Topic |
|:-:|-------|:-:|-------|
| 1 | 🔢 String to number conversion | 9 | ➡️ Arrow functions |
| 2 | ❓ Falsy value checks | 10 | 📦 Object destructuring |
| 3 | 🔁 Loops with `continue` | 11 | ➕ Rest parameters and `reduce` |
| 4 | 🧹 `filter` | 12 | ⏳ Promises and `setTimeout` |
| 5 | 🔗 Spread operator | 13 | 📈 Finding the largest number |
| 6 | 📅 `switch` statements | 14 | 🗝️ `Object.keys` |
| 7 | 🗺️ `map` | 15 | ✂️ `split` |
| 8 | ➗ Divisibility checks | | |

### 📝 Part 2: Essay questions

1. 🔄 `forEach` vs `for...of`
2. 🏗️ Hoisting and the Temporal Dead Zone
3. ⚖️ `==` vs `===`
4. 🛡️ `try...catch` and async error handling
5. 🔀 Type conversion vs type coercion

### 🏆 Bonus

[`assignment1/bonus.js`](assignment1/bonus.js): **Counter II**, a closure that returns `increment`, `decrement` and `reset`.

---

## ⚙️ Assignment 2: Node.js core modules and an HTTP API

### 🛠️ Part 1: Core modules

📄 [`assignment2/part1/index.js`](assignment2/part1/index.js)

| Module | Questions | What's covered |
|--------|:---------:|----------------|
| 🛣️ `path` | Q1–Q9 | `basename`, `extname`, `parse`, `join`, `resolve`, `isAbsolute` |
| 📂 `fs` | Q10–Q11, Q14–Q16 | Read, write, delete, `mkdir`, checking whether a directory exists |
| 📣 `events` | Q12–Q13 | `EventEmitter`, listening for and emitting events with data |
| 💻 `os` | Q17 | Platform and CPU architecture |
| 🌊 `stream` | Q18–Q19 | Readable and writable streams, `pipe` |
| 🗜️ `zlib` | Q20 | Gzip compression with `pipeline` |

> 💡 Each question has its test call right below it, commented out. Uncomment one to run it.

### 🌐 Part 2: Users CRUD API

📄 [`assignment2/part2/server.js`](assignment2/part2/server.js)

A REST API built on Node's core `http` module. Users are stored in [`users.json`](assignment2/part2/users.json).

| Method | Endpoint | Description | Success | Errors |
|:------:|----------|-------------|:-------:|:------:|
| 🟢 `GET` | `/user` | Get all users | `200` | `500` |
| 🟢 `GET` | `/user/:id` | Get one user by ID | `200` | `404` |
| 🟡 `POST` | `/user` | Create a user | `201` | `400` `409` |
| 🔵 `PATCH` | `/user/:id` | Update some of a user's fields | `200` | `400` `404` `409` |
| 🔴 `DELETE` | `/user/:id` | Delete a user | `200` | `404` |

**✅ Validation**

- `name`, `age` and `email` are all required when creating a user.
- `age` must be a number.
- Email addresses must be unique, ignoring case (`409 Conflict`).
- A `PATCH` request must include at least one field.

<details>
<summary>📨 Example request and response</summary>

```http
POST /user HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "name": "Ali",
  "age": 25,
  "email": "ali@gmail.com"
}
```

```json
{
  "message": "User added successfully",
  "user": {
    "id": 1,
    "name": "Ali",
    "age": 25,
    "email": "ali@gmail.com"
  }
}
```

</details>

### 🏆 Bonus

[`assignment2/bonus.js`](assignment2/bonus.js): **Kth Missing Positive Number** (LeetCode 1539).

---

## 🚂 Assignment 3: Node internals and an Express CRUD API

### 🧠 Part 1: Node internals

📄 [`assignment3/part1/answers.md`](assignment3/part1/answers.md)

| # | Question |
|:-:|----------|
| 1 | 🔄 What is the Node.js event loop? |
| 2 | 📚 What is libuv and what role does it play? |
| 3 | ⚙️ How does Node.js handle asynchronous operations under the hood? |
| 4 | 🥞 Call stack vs event queue vs event loop |
| 5 | 🧵 The thread pool and `UV_THREADPOOL_SIZE` |
| 6 | 🚦 Blocking vs non-blocking code |

### 🌐 Part 2: Users CRUD API with Express

📄 [`assignment3/part2/server.js`](assignment3/part2/server.js)

A REST API built with **Express 5**. Every request reads and writes [`users.json`](assignment3/part2/users.json) through `fs/promises`; no user data is kept in memory between requests.

| Method | Endpoint | Description | Success | Errors |
|:------:|----------|-------------|:-------:|:------:|
| 🟡 `POST` | `/user` | Add a user (email must be unique) | `201` | `400` `409` |
| 🔵 `PATCH` | `/user/:id` | Update a user's name, age or email | `200` | `400` `404` `409` |
| 🔴 `DELETE` | `/user{/:id}` | Delete a user, ID from params or body | `200` | `404` |
| 🟢 `GET` | `/user/getByName?name=` | Get a user by name | `200` | `404` |
| 🟢 `GET` | `/user` | Get all users | `200` | `500` |
| 🟢 `GET` | `/user/filter?minAge=` | Get users at or above a minimum age | `200` | `400` `404` |
| 🟢 `GET` | `/user/:id` | Get one user by ID | `200` | `404` |

**📝 Notes**

- `/user/getByName` and `/user/filter` are registered **before** `/user/:id`, so Express doesn't read `getByName` or `filter` as an ID.
- `{/:id}` is Express 5 syntax for an optional route segment.
- Email checks ignore case. A bad JSON body returns `400`.

<details>
<summary>📨 Example requests and responses</summary>

| Request | Response |
|---------|----------|
| `POST /user` `{"name":"ali","age":27,"email":"user@email.com"}` | `{ "message": "User added successfully." }` |
| `POST /user` with the same email | `{ "message": "Email already exists." }` |
| `PATCH /user/1` `{"age":30}` | `{ "message": "User age updated successfully." }` |
| `DELETE /user/99` | `{ "message": "User ID not found." }` |
| `GET /user/getByName?name=ali` | `{ "id": 1, "name": "ali", "age": 30, "email": "user@email.com" }` |
| `GET /user/filter?minAge=50` | `{ "message": "no user found" }` |
| `GET /user/99` | `{ "message": "User not found." }` |

</details>

### 🏆 Bonus

[`assignment3/bonus.js`](assignment3/bonus.js): **Longest Common Prefix** (LeetCode 14). It starts from the first word and trims the prefix until every word starts with it.

---

## 🐬 Assignment 4: ERD, schema mapping and a MySQL REST API

### 🗺️ Part 1: ERD

📄 [`assignment4/part1/erd.md`](assignment4/part1/erd.md)

A Chen-notation ERD for **Musicana Records**: `Musician`, `Instrument`, `Album` and `Song`, linked by **Plays** (M:N), **Performs** (M:N), **Contains** (1:N) and **Produces** (1:N).

### 🧱 Part 2: Schema mapping

📄 [`assignment4/part2/schema.md`](assignment4/part2/schema.md)

The `User – Own – Product` ERD mapped to `Users`, `UserPhones` (multi-valued `phone`) and `Products` (FK `userId`, since **Own** is 1:N). SQL in [`schema.sql`](assignment4/part2/schema.sql).

### 🌐 Part 3: Retail store API (Express 5 + MySQL)

📄 [`assignment4/part3/src/`](assignment4/part3/src/)

On start the server creates the `retail_store` database and the `Suppliers`, `Products` and `Sales` tables (Q1), then listens on port 3000. Every SQL statement is also collected in [`sql/queries.sql`](assignment4/part3/sql/queries.sql).

| Q | Method | Endpoint | Description |
|:-:|:------:|----------|-------------|
| 2 | 🟡 `POST` | `/products` | Create a product |
| 2 | 🟢 `GET` | `/products` | Get all products |
| 2 | 🟢 `GET` | `/products/:id` | Get a product by ID |
| 2 | 🔵 `PATCH` | `/products/:id` | Update a product |
| 2 | 🔴 `DELETE` | `/products/:id` | Delete a product |
| 3 | 🟡 `POST` | `/suppliers` | Create a supplier |
| 3 | 🟢 `GET` | `/suppliers` | Get all suppliers |
| 3 | 🔵 `PATCH` | `/suppliers/:id` | Update a supplier |
| 3 | 🔴 `DELETE` | `/suppliers/:id` | Delete a supplier |
| 4 | 🟡 `POST` | `/sales` | Record a sale (takes the units out of stock) |
| 4 | 🟢 `GET` | `/sales` | Get all sales |
| 4 | 🟢 `GET` | `/sales/product/:productId` | Get the sales of one product |
| 5 | 🟡 `POST` | `/schema/products/category` | Add a `Category` column |
| 5 | 🔴 `DELETE` | `/schema/products/category` | Remove the `Category` column |
| 5 | 🔵 `PATCH` | `/schema/suppliers/contact-number` | `ContactNumber` → `VARCHAR(15)` |
| 5 | 🔵 `PATCH` | `/schema/products/product-name` | `ProductName` → `NOT NULL` |
| 6 | 🟡 `POST` | `/data/seed` | Insert FreshFoods, Milk, Bread, Eggs and the Milk sale |
| 7 | 🔵 `PATCH` | `/data/bread/price` | Set Bread's price to 25.00 |
| 8 | 🔴 `DELETE` | `/data/eggs` | Delete Eggs |
| 9 | 🟢 `GET` | `/reports/total-sold` | Total quantity sold per product (`SUM`) |
| 10 | 🟢 `GET` | `/reports/highest-stock` | Product with the highest stock (`MAX`) |
| 11 | 🟢 `GET` | `/reports/suppliers-starting-with-f` | Suppliers whose names start with F (`LIKE`) |
| 12 | 🟢 `GET` | `/reports/never-sold` | Products never sold (`LEFT JOIN … IS NULL`) |
| 13 | 🟢 `GET` | `/reports/sales-details` | Sales with product names (`JOIN`) |
| 14 | 🟡 `POST` | `/admin/store-manager` | Create `store_manager` with SELECT, INSERT, UPDATE |
| 15 | 🟡 `POST` | `/admin/store-manager/revoke-update` | Revoke UPDATE |
| 16 | 🟡 `POST` | `/admin/store-manager/grant-delete-sales` | Grant DELETE on `Sales` only |

**📝 Notes**

- Request bodies use the column names, e.g. `{"ProductName":"Milk","Price":15,"StockQuantity":50,"SupplierID":1}`.
- `/admin` endpoints need the `x-admin-key` header to match `ADMIN_KEY` in `.env`; with no key set they are off. The same steps are in [`sql/store_manager.sql`](assignment4/part3/sql/store_manager.sql).
- Deleting a supplier keeps its products (`SupplierID` becomes `NULL`); deleting a product deletes its sales.
- Running a schema change twice (e.g. adding `Category` again) returns `409`.

### 🐘 Running it with XAMPP and phpMyAdmin

1. Open the **XAMPP Control Panel** and click **Start** next to **Apache** and **MySQL**.
2. Start the API. `.env.example` already matches XAMPP (user `root`, no password, port `3306`):

   ```bash
   cd assignment4/part3
   npm install
   cp .env.example .env
   npm start
   ```

3. Open 👉 **http://localhost/phpmyadmin**. The `retail_store` database now shows in the left sidebar, with the `Products`, `Sales` and `Suppliers` tables (Windows shows their names in lowercase).
4. Send the requests from Postman, then click a table in phpMyAdmin (or refresh it) to see the rows change.
5. To check Q14–Q16, open the **User accounts** tab and look at `store_manager`, or run [`sql/store_manager.sql`](assignment4/part3/sql/store_manager.sql) in the **SQL** tab.

<details>
<summary>🍎 On a Mac without XAMPP (Homebrew)</summary>

XAMPP for macOS is Intel-only and fails Gatekeeper, so on Apple Silicon the same parts come from Homebrew: MariaDB (the database inside XAMPP) and phpMyAdmin.

```bash
brew install mariadb php phpmyadmin
brew services start mariadb
php -S 127.0.0.1:8080 -t /opt/homebrew/share/phpmyadmin
```

Then open 👉 **http://127.0.0.1:8080**. To match XAMPP, `root` logs in with no password from this machine only, and phpMyAdmin logs in as `root` automatically (`auth_type = 'config'` in `/opt/homebrew/etc/phpmyadmin.config.inc.php`).

</details>

> 💡 Any `.sql` file here can be pasted into phpMyAdmin's **SQL** tab or loaded from the **Import** tab, including the Part 2 [`schema.sql`](assignment4/part2/schema.sql).

### 🏆 Bonus

[`assignment4/bonus.txt`](assignment4/bonus.txt): **Customer Who Visited but Did Not Make Any Transactions** (LeetCode 1581), with a `LEFT JOIN` and `IS NULL`.

---

## 🚀 Getting started

### 📋 Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- For Assignment 4: [XAMPP](https://www.apachefriends.org/) (MariaDB + phpMyAdmin), or MySQL 8

### 📥 Installation

```bash
git clone https://github.com/MohamedFouad99/nodejs-practice.git
cd nodejs-practice
```

Assignments 1 and 2 use only Node's built-in modules, so they need no `npm install`. Assignment 3 uses Express:

```bash
cd assignment3/part2
npm install
```

Assignment 4 uses Express and mysql2. Copy `.env.example` to `.env` and set your MySQL user and password:

```bash
cd assignment4/part3
npm install
cp .env.example .env
```

### ▶️ Running

```bash
# 🧩 Assignment 1
node assignment1/index.js
node assignment1/bonus.js

# ⚙️ Assignment 2, part 1
node assignment2/part1/index.js

# 🏆 Assignment 2 bonus
node assignment2/bonus.js

# 🌐 Assignment 2, part 2: start the API
cd assignment2/part2
npm start

# 🏆 Assignment 3 bonus
node assignment3/bonus.js

# 🚂 Assignment 3, part 2: start the Express API
cd assignment3/part2
npm start

# 🐬 Assignment 4, part 3: start the MySQL API (MySQL must be running)
cd assignment4/part3
npm start
```

All servers run at 👉 **http://localhost:3000**, so run one at a time.

---

## 🧪 Testing the API

### 📮 Postman

#### Assignment 2 (`http` module)

Every endpoint is in a ready-made Postman collection:

[![Run in Postman](https://img.shields.io/badge/Open_in-Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)](https://www.postman.com/telecoms-operator-53572826/nodejs-assignment/collection/17281365-a1c128ae-ee5f-4c7c-9b69-dc0e8936a92b?action=share&source=copy-link&creator=17281365)

#### Assignment 3 (Express)

[![Run in Postman](https://img.shields.io/badge/Open_in-Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)](https://www.postman.com/telecoms-operator-53572826/nodejs-assignment/collection/urspcfv/assignment-3-users-crud-express)

1. Start the server with `npm start` in `assignment3/part2`.
2. Run the requests from top to bottom. The `{{baseUrl}}` variable is set to `http://localhost:3000`.

| # | Request | Method | URL |
|:-:|---------|:------:|-----|
| 1 | Add User | `POST` | `/user` |
| 2 | Add User (Duplicate Email) | `POST` | `/user` |
| 3 | Get All Users | `GET` | `/user` |
| 4 | Get User By ID | `GET` | `/user/1` |
| 5 | Get User By Name | `GET` | `/user/getByName?name=ali` |
| 6 | Filter Users By Min Age | `GET` | `/user/filter?minAge=25` |
| 7 | Update User | `PATCH` | `/user/1` |
| 8 | Delete User By Params | `DELETE` | `/user/1` |
| 9 | Delete User By Body | `DELETE` | `/user` with `{ "id": 1 }` |

#### Assignment 4 (Express + MySQL)

Import [`assignment4/part3/postman_collection.json`](assignment4/part3/postman_collection.json) into Postman. Run **Insert sample data** first; set the `adminKey` collection variable for the admin requests.

### 💻 cURL

The same commands work for both APIs; the Assignment 3 extras are at the end.

```bash
# Get all users
curl http://localhost:3000/user

# Create a user
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Ali","age":25,"email":"ali@gmail.com"}'

# Update a user
curl -X PATCH http://localhost:3000/user/1 \
  -H "Content-Type: application/json" \
  -d '{"age":26}'

# Delete a user
curl -X DELETE http://localhost:3000/user/1

# Assignment 3 only: delete by body, search by name, filter by age
curl -X DELETE http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"id":1}'
curl "http://localhost:3000/user/getByName?name=Ali"
curl "http://localhost:3000/user/filter?minAge=25"
```

---

<div align="center">

Made with 💚 by **[Mohamed Fouad](https://github.com/MohamedFouad99)**

⭐ If you found this useful, give the repo a star.

</div>
