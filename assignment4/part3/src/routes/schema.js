const { Router } = require("express");
const { pool } = require("../db");

const router = Router();

// Q5: changes to the table structure (ALTER TABLE).
// Running one twice fails in MySQL (e.g. the column already exists); the error
// handler in server.js turns that into a 409 with a clear message.

// Q5: POST /schema/products/category → add a Category column to Products
router.post("/products/category", async (req, res) => {
    await pool.query("ALTER TABLE Products ADD COLUMN Category VARCHAR(100)");
    return res.json({ message: "Category column added to Products." });
});

// Q5: DELETE /schema/products/category → remove the Category column
router.delete("/products/category", async (req, res) => {
    await pool.query("ALTER TABLE Products DROP COLUMN Category");
    return res.json({ message: "Category column removed from Products." });
});

// Q5: PATCH /schema/suppliers/contact-number → change ContactNumber to VARCHAR(15)
router.patch("/suppliers/contact-number", async (req, res) => {
    await pool.query("ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)");
    return res.json({ message: "Suppliers.ContactNumber is now VARCHAR(15)." });
});

// Q5: PATCH /schema/products/product-name → add a NOT NULL constraint to ProductName
router.patch("/products/product-name", async (req, res) => {
    await pool.query("ALTER TABLE Products MODIFY ProductName TEXT NOT NULL");
    return res.json({ message: "Products.ProductName is now NOT NULL." });
});

// GET /schema/:table → show a table's columns (extra, to check the changes above)
router.get("/:table", async (req, res) => {
    const table = { products: "Products", suppliers: "Suppliers", sales: "Sales" }[req.params.table.toLowerCase()];
    if (!table) return res.status(404).json({ message: "Table must be products, suppliers or sales." });

    const [columns] = await pool.query(`SHOW COLUMNS FROM ${table}`);
    return res.json(columns);
});

module.exports = router;
