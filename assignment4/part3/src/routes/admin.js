const { Router } = require("express");
const crypto = require("crypto");
const { pool, DB_NAME } = require("../db");

const router = Router();

const MANAGER = "store_manager";
const MANAGER_HOST = process.env.STORE_MANAGER_HOST || "localhost";

// Every /admin request must send the x-admin-key header matching ADMIN_KEY in .env.
// With no ADMIN_KEY set, the admin endpoints are turned off.
router.use((req, res, next) => {
    const adminKey = process.env.ADMIN_KEY;
    if (!adminKey) {
        return res.status(503).json({ message: "Admin endpoints are off: set ADMIN_KEY in .env." });
    }

    const sent = Buffer.from(req.get("x-admin-key") ?? "");
    const expected = Buffer.from(adminKey);
    // timingSafeEqual compares in constant time, so the key can't be guessed from response times
    if (sent.length !== expected.length || !crypto.timingSafeEqual(sent, expected)) {
        return res.status(401).json({ message: "Missing or wrong x-admin-key header." });
    }
    next();
});

// pool.query() (not execute) escapes ? and ?? on the client, which also works in
// CREATE USER / GRANT / REVOKE, where server-side placeholders are not allowed.

// Q14: POST /admin/store-manager → create store_manager with SELECT, INSERT, UPDATE on all tables
router.post("/store-manager", async (req, res) => {
    const { password } = req.body ?? {};
    if (typeof password !== "string" || password.length < 8) {
        return res.status(400).json({ message: "password is required, at least 8 characters." });
    }

    // If the user already exists, CREATE USER fails with ER_CANNOT_USER → 409
    await pool.query("CREATE USER ?@? IDENTIFIED BY ?", [MANAGER, MANAGER_HOST, password]);
    await pool.query("GRANT SELECT, INSERT, UPDATE ON ??.* TO ?@?", [DB_NAME, MANAGER, MANAGER_HOST]);

    return res.status(201).json({
        message: `User '${MANAGER}' created with SELECT, INSERT, UPDATE on ${DB_NAME}.*`,
    });
});

// Q15: POST /admin/store-manager/revoke-update → take UPDATE away
router.post("/store-manager/revoke-update", async (req, res) => {
    await pool.query("REVOKE UPDATE ON ??.* FROM ?@?", [DB_NAME, MANAGER, MANAGER_HOST]);
    return res.json({ message: `UPDATE revoked from '${MANAGER}'.` });
});

// Q16: POST /admin/store-manager/grant-delete-sales → DELETE on the Sales table only
router.post("/store-manager/grant-delete-sales", async (req, res) => {
    await pool.query("GRANT DELETE ON ?? TO ?@?", [`${DB_NAME}.Sales`, MANAGER, MANAGER_HOST]);
    return res.json({ message: `DELETE on ${DB_NAME}.Sales granted to '${MANAGER}'.` });
});

// GET /admin/store-manager/grants → show the user's current permissions (extra, to check Q14–Q16)
router.get("/store-manager/grants", async (req, res) => {
    const [rows] = await pool.query("SHOW GRANTS FOR ?@?", [MANAGER, MANAGER_HOST]);
    // MariaDB adds "IDENTIFIED BY PASSWORD '<hash>'": leave the hash out of the response
    const grants = rows.map((row) => Object.values(row)[0].replace(/ IDENTIFIED BY PASSWORD '[^']*'/, ""));
    return res.json(grants);
});

module.exports = router;
