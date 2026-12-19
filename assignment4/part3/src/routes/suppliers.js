const { Router } = require("express");
const { pool } = require("../db");
const { parseId, isNonEmptyString, isValidPhone } = require("../validators");

const router = Router();

const PHONE_MESSAGE = "ContactNumber must be 6–14 digits, with an optional leading +.";

async function findSupplier(id) {
    const [rows] = await pool.execute("SELECT * FROM Suppliers WHERE SupplierID = ?", [id]);
    return rows[0];
}

// Q3: POST /suppliers → create a supplier
router.post("/", async (req, res) => {
    const { SupplierName, ContactNumber } = req.body ?? {};

    if (!isNonEmptyString(SupplierName)) {
        return res.status(400).json({ message: "SupplierName is required." });
    }
    if (!isValidPhone(ContactNumber)) {
        return res.status(400).json({ message: PHONE_MESSAGE });
    }

    const [result] = await pool.execute(
        "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
        [SupplierName.trim(), ContactNumber]
    );

    return res.status(201).json({
        message: "Supplier created successfully.",
        supplier: await findSupplier(result.insertId),
    });
});

// Q3: GET /suppliers → all suppliers
router.get("/", async (req, res) => {
    const [rows] = await pool.query("SELECT * FROM Suppliers ORDER BY SupplierID");
    return res.json(rows);
});

// GET /suppliers/:id → one supplier (extra, handy for checking updates)
router.get("/:id", async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: "Supplier ID must be a positive integer." });

    const supplier = await findSupplier(id);
    if (!supplier) return res.status(404).json({ message: "Supplier not found." });

    return res.json(supplier);
});

// Q3: PATCH /suppliers/:id → update SupplierName and/or ContactNumber
router.patch("/:id", async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: "Supplier ID must be a positive integer." });

    const { SupplierName, ContactNumber } = req.body ?? {};
    const updates = {};

    if (SupplierName !== undefined) {
        if (!isNonEmptyString(SupplierName)) {
            return res.status(400).json({ message: "SupplierName must be a non-empty string." });
        }
        updates.SupplierName = SupplierName.trim();
    }
    if (ContactNumber !== undefined) {
        if (!isValidPhone(ContactNumber)) return res.status(400).json({ message: PHONE_MESSAGE });
        updates.ContactNumber = ContactNumber;
    }

    const columns = Object.keys(updates);
    if (columns.length === 0) {
        return res.status(400).json({ message: "Send SupplierName and/or ContactNumber." });
    }

    const [result] = await pool.query(
        `UPDATE Suppliers SET ${columns.map((c) => `${c} = ?`).join(", ")} WHERE SupplierID = ?`,
        [...Object.values(updates), id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Supplier not found." });

    return res.json({
        message: "Supplier updated successfully.",
        supplier: await findSupplier(id),
    });
});

// Q3: DELETE /suppliers/:id → delete a supplier (its products stay, with SupplierID = NULL)
router.delete("/:id", async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: "Supplier ID must be a positive integer." });

    const [result] = await pool.execute("DELETE FROM Suppliers WHERE SupplierID = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Supplier not found." });

    return res.json({ message: "Supplier deleted successfully." });
});

module.exports = router;
