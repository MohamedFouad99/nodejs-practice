const { Router } = require("express");
const { pool } = require("../db");
const {
    parseId,
    isNonEmptyString,
    isValidPrice,
    isNonNegativeInt,
    isPositiveInt,
} = require("../validators");

const router = Router();

// Columns a client may set, each with its check and error message.
// Category only exists after POST /schema/products/category (Q5).
const PRODUCT_FIELDS = {
    ProductName: [isNonEmptyString, "ProductName must be a non-empty string."],
    Price: [isValidPrice, "Price must be a number ≥ 0 with at most 2 decimals."],
    StockQuantity: [isNonNegativeInt, "StockQuantity must be an integer ≥ 0."],
    SupplierID: [(v) => v === null || isPositiveInt(v), "SupplierID must be a positive integer or null."],
    Category: [(v) => v === null || isNonEmptyString(v), "Category must be a non-empty string or null."],
};

// Keep only known fields from the body and check them. Returns { values } or { error }.
function readProductFields(body) {
    const values = {};
    for (const [field, [isValid, message]] of Object.entries(PRODUCT_FIELDS)) {
        if (body[field] === undefined) continue;
        if (!isValid(body[field])) return { error: message };
        values[field] = typeof body[field] === "string" ? body[field].trim() : body[field];
    }
    return { values };
}

const SELECT_PRODUCTS = `
    SELECT p.*, s.SupplierName
    FROM Products p
    LEFT JOIN Suppliers s ON s.SupplierID = p.SupplierID
`;

async function findProduct(id) {
    const [rows] = await pool.execute(`${SELECT_PRODUCTS} WHERE p.ProductID = ?`, [id]);
    return rows[0];
}

// Q2: POST /products → create a product
router.post("/", async (req, res) => {
    const body = req.body ?? {};
    const { values, error } = readProductFields(body);
    if (error) return res.status(400).json({ message: error });

    if (values.ProductName === undefined || values.Price === undefined || values.StockQuantity === undefined) {
        return res.status(400).json({ message: "ProductName, Price and StockQuantity are required." });
    }

    const columns = Object.keys(values);
    const [result] = await pool.query(
        `INSERT INTO Products (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`,
        Object.values(values)
    );

    return res.status(201).json({
        message: "Product created successfully.",
        product: await findProduct(result.insertId),
    });
});

// Q2: GET /products → all products
router.get("/", async (req, res) => {
    const [rows] = await pool.query(`${SELECT_PRODUCTS} ORDER BY p.ProductID`);
    return res.json(rows);
});

// Q2: GET /products/:id → one product
router.get("/:id", async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: "Product ID must be a positive integer." });

    const product = await findProduct(id);
    if (!product) return res.status(404).json({ message: "Product not found." });

    return res.json(product);
});

// Q2: PATCH /products/:id → update some of a product's fields
router.patch("/:id", async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: "Product ID must be a positive integer." });

    const { values, error } = readProductFields(req.body ?? {});
    if (error) return res.status(400).json({ message: error });

    const columns = Object.keys(values);
    if (columns.length === 0) {
        return res.status(400).json({
            message: `Send at least one of: ${Object.keys(PRODUCT_FIELDS).join(", ")}.`,
        });
    }

    const [result] = await pool.query(
        `UPDATE Products SET ${columns.map((c) => `${c} = ?`).join(", ")} WHERE ProductID = ?`,
        [...Object.values(values), id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Product not found." });

    return res.json({
        message: "Product updated successfully.",
        product: await findProduct(id),
    });
});

// Q2: DELETE /products/:id → delete a product (its sales are deleted with it)
router.delete("/:id", async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: "Product ID must be a positive integer." });

    const [result] = await pool.execute("DELETE FROM Products WHERE ProductID = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Product not found." });

    return res.json({ message: "Product deleted successfully." });
});

module.exports = router;
