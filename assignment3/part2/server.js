const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = 3000;
const USERS_FILE = path.join(__dirname, "users.json");

//! Postman collection for testing the API endpoints : https://www.postman.com/telecoms-operator-53572826/nodejs-assignment/collection/urspcfv/assignment-3-users-crud-express

// Parse JSON request bodies
app.use(express.json());

// Read users from the JSON file (every request reads the file, nothing is kept in memory)
async function readUsers() {
    try {
        const data = await fs.readFile(USERS_FILE, "utf8");
        return data.trim() ? JSON.parse(data) : [];
    } catch (error) {
        if (error.code === "ENOENT") return [];
        throw error;
    }
}

// Write users to the JSON file
async function writeUsers(users) {
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}

// Q1: POST /user → add a new user (email must be unique)
app.post("/user", async (req, res, next) => {
    try {
        const { name, age, email } = req.body ?? {};

        if (!name || age === undefined || !email) {
            return res.status(400).json({ message: "Name, age and email are required." });
        }

        const users = await readUsers();

        const emailExists = users.some(
            (user) => user.email.toLowerCase() === email.toLowerCase()
        );
        if (emailExists) {
            return res.status(409).json({ message: "Email already exists." });
        }

        // New ID = biggest existing ID + 1
        const newId = users.reduce((max, user) => Math.max(max, user.id), 0) + 1;

        users.push({ id: newId, name, age: Number(age), email });
        await writeUsers(users);

        return res.status(201).json({ message: "User added successfully." });
    } catch (error) {
        next(error);
    }
});

// Q2: PATCH /user/:id → update name, age or email
app.patch("/user/:id", async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const users = await readUsers();

        const user = users.find((u) => u.id === id);
        if (!user) {
            return res.status(404).json({ message: "User ID not found." });
        }

        const body = req.body ?? {};
        const updatedFields = ["name", "age", "email"].filter(
            (field) => body[field] !== undefined
        );
        if (updatedFields.length === 0) {
            return res.status(400).json({ message: "Provide name, age or email to update." });
        }

        // The new email must not belong to another user
        if (body.email !== undefined) {
            const emailTaken = users.some(
                (u) => u.id !== id && u.email.toLowerCase() === body.email.toLowerCase()
            );
            if (emailTaken) {
                return res.status(409).json({ message: "Email already exists." });
            }
        }

        for (const field of updatedFields) {
            user[field] = field === "age" ? Number(body.age) : body[field];
        }
        await writeUsers(users);

        // e.g. "User age updated successfully." or "User name, email updated successfully."
        return res.json({ message: `User ${updatedFields.join(", ")} updated successfully.` });
    } catch (error) {
        next(error);
    }
});

// Q3: DELETE /user{/:id} → id from optional params or from the body
app.delete("/user{/:id}", async (req, res, next) => {
    try {
        const id = Number(req.params.id ?? req.body?.id);
        const users = await readUsers();

        const userIndex = users.findIndex((u) => u.id === id);
        if (userIndex === -1) {
            return res.status(404).json({ message: "User ID not found." });
        }

        users.splice(userIndex, 1);
        await writeUsers(users);

        return res.json({ message: "User deleted successfully." });
    } catch (error) {
        next(error);
    }
});

// Q4: GET /user/getByName?name=ali
// (must be defined before GET /user/:id, or "getByName" would be read as an id)
app.get("/user/getByName", async (req, res, next) => {
    try {
        const name = req.query.name?.toLowerCase();
        const users = await readUsers();

        const user = users.find((u) => u.name.toLowerCase() === name);
        if (!user) {
            return res.status(404).json({ message: "User name not found." });
        }

        return res.json(user);
    } catch (error) {
        next(error);
    }
});

// Q6: GET /user/filter?minAge=25
app.get("/user/filter", async (req, res, next) => {
    try {
        const minAge = Number(req.query.minAge);
        if (req.query.minAge === undefined || Number.isNaN(minAge)) {
            return res.status(400).json({ message: "minAge must be a number." });
        }

        const users = await readUsers();
        const filtered = users.filter((u) => u.age >= minAge);

        if (filtered.length === 0) {
            return res.status(404).json({ message: "no user found" });
        }

        return res.json(filtered);
    } catch (error) {
        next(error);
    }
});

// Q5: GET /user → all users
app.get("/user", async (req, res, next) => {
    try {
        return res.json(await readUsers());
    } catch (error) {
        next(error);
    }
});

// Q7: GET /user/:id → one user
app.get("/user/:id", async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const users = await readUsers();

        const user = users.find((u) => u.id === id);
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        return res.json(user);
    } catch (error) {
        next(error);
    }
});

// Unknown routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found." });
});

// Errors (bad JSON body, file errors, ...)
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON body." });
    }
    console.error(err);
    res.status(500).json({ message: "Internal server error." });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
