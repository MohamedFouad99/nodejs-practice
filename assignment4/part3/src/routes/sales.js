const { Router } = require("express");
const { pool } = require("../db");
const { parseId, isPositiveInt, isValidDate } = require("../validators");

const router = Router();

// Q4: POST /sales → record a sale and take the units out of stock.
// Runs in a transaction, and FOR UPDATE locks the product row so two sales at
// the same time can't both sell the last units.
router.post("/", async (req, res) => {
    const { ProductID, QuantitySold, SaleDate } = req.body ?? {};

    if (!isPositiveInt(ProductID)) {
        return res.status(400).json({ message: "ProductID must be a positive integer." });
    }
    if (!isPositiveInt(QuantitySold)) {
        return res.status(400).json({ message: "QuantitySold must be a positive integer." });
    }
    if (SaleDate !== undefined && !isValidDate(SaleDate)) {
        return res.status(400).json({ message: "SaleDate must be a valid date (YYYY-MM-DD)." });
    }

    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        const [products] = await connection.execute(
            "SELECT StockQuantity FROM Products WHERE ProductID = ? FOR UPDATE",
            [ProductID]
        );
        if (products.length === 0) {
            await connection.rollback();
            return res.status(404).json({ message: "Product not found." });
        }

        const stock = products[0].StockQuantity ?? 0;
        if (stock < QuantitySold) {
            await connection.rollback();
            return res.status(409).json({ message: `Not enough stock: only ${stock} left.` });
        }

        await connection.execute(
            "UPDATE Products SET StockQuantity = StockQuantity - ? WHERE ProductID = ?",
            [QuantitySold, ProductID]
        );
        // No SaleDate in the body → today's date
        const [result] = await connection.execute(
            "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, COALESCE(?, CURDATE()))",
            [ProductID, QuantitySold, SaleDate ?? null]
        );

        await connection.commit();

        const [sales] = await pool.execute("SELECT * FROM Sales WHERE SaleID = ?", [result.insertId]);
        return res.status(201).json({ message: "Sale recorded successfully.", sale: sales[0] });
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
});

// Q4: GET /sales → all sales
router.get("/", async (req, res) => {
    const [rows] = await pool.query("SELECT * FROM Sales ORDER BY SaleDate, SaleID");
    return res.json(rows);
});

// Q4: GET /sales/product/:productId → sales of one product
router.get("/product/:productId", async (req, res) => {
    const productId = parseId(req.params.productId);
    if (!productId) return res.status(400).json({ message: "Product ID must be a positive integer." });

    const [products] = await pool.execute("SELECT ProductID FROM Products WHERE ProductID = ?", [productId]);
    if (products.length === 0) return res.status(404).json({ message: "Product not found." });

    const [rows] = await pool.execute(
        "SELECT * FROM Sales WHERE ProductID = ? ORDER BY SaleDate, SaleID",
        [productId]
    );
    return res.json(rows);
});

module.exports = router;
