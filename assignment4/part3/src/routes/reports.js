const { Router } = require("express");
const { pool } = require("../db");

const router = Router();

// Q9: GET /reports/total-sold → total quantity sold for each product (SUM + GROUP BY).
// LEFT JOIN keeps products with no sales, and COALESCE shows them as 0.
router.get("/total-sold", async (req, res) => {
    const [rows] = await pool.query(`
        SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
        FROM Products p
        LEFT JOIN Sales s ON s.ProductID = p.ProductID
        GROUP BY p.ProductID
        ORDER BY TotalQuantitySold DESC, p.ProductID
    `);
    return res.json(rows);
});

// Q10: GET /reports/highest-stock → product(s) with the highest stock quantity.
// MAX() in a subquery returns every product tied for the top, not just one.
router.get("/highest-stock", async (req, res) => {
    const [rows] = await pool.query(`
        SELECT *
        FROM Products
        WHERE StockQuantity = (SELECT MAX(StockQuantity) FROM Products)
    `);
    if (rows.length === 0) return res.status(404).json({ message: "No products found." });

    return res.json(rows);
});

// Q11: GET /reports/suppliers-starting-with-f → suppliers whose names start with F
router.get("/suppliers-starting-with-f", async (req, res) => {
    const [rows] = await pool.query("SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'");
    return res.json(rows);
});

// Q12: GET /reports/never-sold → products that have never been sold
router.get("/never-sold", async (req, res) => {
    const [rows] = await pool.query(`
        SELECT p.*
        FROM Products p
        LEFT JOIN Sales s ON s.ProductID = p.ProductID
        WHERE s.SaleID IS NULL
        ORDER BY p.ProductID
    `);
    return res.json(rows);
});

// Q13: GET /reports/sales-details → every sale with its product name (INNER JOIN)
router.get("/sales-details", async (req, res) => {
    const [rows] = await pool.query(`
        SELECT s.SaleID, p.ProductName, s.QuantitySold, s.SaleDate
        FROM Sales s
        INNER JOIN Products p ON p.ProductID = s.ProductID
        ORDER BY s.SaleDate, s.SaleID
    `);
    return res.json(rows);
});

module.exports = router;
