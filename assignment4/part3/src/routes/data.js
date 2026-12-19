const { Router } = require("express");
const { pool } = require("../db");

const router = Router();

// Q6: POST /data/seed → insert the sample data, all or nothing (one transaction).
// Running it a second time returns 409 instead of adding FreshFoods again.
router.post("/seed", async (req, res) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        const [existing] = await connection.execute(
            "SELECT SupplierID FROM Suppliers WHERE SupplierName = 'FreshFoods' FOR UPDATE"
        );
        if (existing.length > 0) {
            await connection.rollback();
            return res.status(409).json({ message: "The sample data is already inserted." });
        }

        // a. the supplier
        const [supplier] = await connection.execute(
            "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
            ["FreshFoods", "01001234567"]
        );
        const supplierId = supplier.insertId;

        // b. three products, all from FreshFoods
        const productIds = {};
        for (const [name, price, stock] of [
            ["Milk", 15.0, 50],
            ["Bread", 10.0, 30],
            ["Eggs", 20.0, 40],
        ]) {
            const [product] = await connection.execute(
                "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
                [name, price, stock, supplierId]
            );
            productIds[name] = product.insertId;
        }

        // c. a sale of 2 units of Milk on 2025-05-20 (recorded as given; stock is left at 50)
        const [sale] = await connection.execute(
            "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
            [productIds.Milk, 2, "2025-05-20"]
        );

        await connection.commit();

        return res.status(201).json({
            message: "Sample data inserted successfully.",
            supplierId,
            productIds,
            saleId: sale.insertId,
        });
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
});

// Q7: PATCH /data/bread/price → set the price of Bread to 25.00
router.patch("/bread/price", async (req, res) => {
    const [result] = await pool.execute(
        "UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'"
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Product 'Bread' not found." });

    return res.json({ message: "Bread price updated to 25.00." });
});

// Q8: DELETE /data/eggs → delete the product Eggs
router.delete("/eggs", async (req, res) => {
    const [result] = await pool.execute("DELETE FROM Products WHERE ProductName = 'Eggs'");
    if (result.affectedRows === 0) return res.status(404).json({ message: "Product 'Eggs' not found." });

    return res.json({ message: "Product 'Eggs' deleted successfully." });
});

module.exports = router;
