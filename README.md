<div align="center">

# 🟢 Node.js Practice

**Node.js and JavaScript assignments, from language basics and Node internals to REST APIs built on the core `http` module and on Express.js.**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)

</div>

---

## 📚 Contents

- [📁 Project structure](#-project-structure)
- [🧩 Assignment 1: JavaScript fundamentals](#-assignment-1-javascript-fundamentals)
- [⚙️ Assignment 2: Node.js core modules and an HTTP API](#️-assignment-2-nodejs-core-modules-and-an-http-api)
- [🚂 Assignment 3: Node internals and an Express CRUD API](#-assignment-3-node-internals-and-an-express-crud-api)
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

## 🚀 Getting started

### 📋 Prerequisites

- [Node.js](https://nodejs.org/) 18 or later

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
```

Both servers run at 👉 **http://localhost:3000**, so run one at a time.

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
