require("dotenv").config();

const express = require("express");
const { initDatabase, pool } = require("./db");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Parse JSON request bodies
app.use(express.json());

// Express 5 passes errors thrown in async handlers to the error handler below,
// so the routes need no try/catch of their own.
app.use("/products", require("./routes/products")); // Q2
app.use("/suppliers", require("./routes/suppliers")); // Q3
app.use("/sales", require("./routes/sales")); // Q4
app.use("/schema", require("./routes/schema")); // Q5
app.use("/data", require("./routes/data")); // Q6, Q7, Q8
app.use("/reports", require("./routes/reports")); // Q9 – Q13
app.use("/admin", require("./routes/admin")); // Q14 – Q16

// Unknown routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found." });
});

// MySQL / MariaDB error codes that are the client's fault, with the status and message to send
const MYSQL_ERRORS = {
    ER_NO_REFERENCED_ROW_2: [400, "The SupplierID or ProductID you sent does not exist."],
    ER_BAD_FIELD_ERROR: [400, "Unknown column. Category only exists after POST /schema/products/category."],
    ER_BAD_NULL_ERROR: [400, "A required column can't be null."],
    ER_DATA_TOO_LONG: [400, "A value is too long for its column."],
    ER_DUP_FIELDNAME: [409, "The column already exists."],
    ER_CANT_DROP_FIELD_OR_KEY: [409, "The column doesn't exist."],
    ER_INVALID_USE_OF_NULL: [409, "Some rows have NULL in this column; fix them before adding NOT NULL."],
    WARN_DATA_TRUNCATED: [409, "Some existing values don't fit the new column type."],
    ER_NONEXISTING_GRANT: [404, "store_manager doesn't exist or has no such permission."],
    ER_CANT_CREATE_USER_WITH_GRANT: [404, "store_manager doesn't exist: create it first (Q14)."], // MySQL
    ER_PASSWORD_NO_MATCH: [404, "store_manager doesn't exist: create it first (Q14)."], // MariaDB (XAMPP)
    ER_CANNOT_USER: [409, "store_manager already exists."],
    ER_NOT_VALID_PASSWORD: [400, "The password doesn't meet MySQL's password policy."],
};

// Errors (bad JSON body, MySQL errors, ...)
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON body." });
    }

    const known = MYSQL_ERRORS[err.code];
    if (known) {
        const [status, message] = known;
        return res.status(status).json({ message });
    }

    console.error(err);
    res.status(500).json({ message: "Internal server error." });
});

// Q1: create the database and tables first, then start listening
initDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        // A refused connection has an empty message but a code (ECONNREFUSED)
        console.error("Could not set up the database:", error.message || error.code);
        console.error("Is MySQL running, and are the DB_* values in .env right?");
        pool.end();
        process.exit(1);
    });
