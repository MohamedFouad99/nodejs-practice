const mysql = require("mysql2/promise");

const DB_NAME = process.env.DB_NAME || "retail_store";

// The name goes into SQL as an identifier, so only allow letters, digits and _
if (!/^\w+$/.test(DB_NAME)) {
    throw new Error("DB_NAME may only contain letters, digits and underscores.");
}

const connectionConfig = {
    // 127.0.0.1, not "localhost": Node may turn localhost into the IPv6 address ::1,
    // and XAMPP's MariaDB usually listens on IPv4 only
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
};

// Q1: connection pool (mysql2/promise).
// The pool opens connections lazily, so it is safe to create it before the
// database exists: initDatabase() creates the database before the first query.
const pool = mysql.createPool({
    ...connectionConfig,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    decimalNumbers: true, // return DECIMAL columns (Price) as numbers, not strings
    dateStrings: true, // return DATE columns as "YYYY-MM-DD", with no timezone shift
});

// Q1: create the database (if it does not exist) and the three tables
async function initDatabase() {
    // A single connection with no database selected, only to create the database
    const connection = await mysql.createConnection(connectionConfig);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await connection.end();

    await pool.query(`
        CREATE TABLE IF NOT EXISTS Suppliers (
            SupplierID    INT AUTO_INCREMENT PRIMARY KEY,
            SupplierName  TEXT,
            ContactNumber TEXT
        )
    `);

    // Deleting a supplier keeps its products and sets their SupplierID to NULL
    await pool.query(`
        CREATE TABLE IF NOT EXISTS Products (
            ProductID     INT AUTO_INCREMENT PRIMARY KEY,
            ProductName   TEXT,
            Price         DECIMAL(10, 2),
            StockQuantity INT,
            SupplierID    INT,
            CONSTRAINT fk_products_supplier
                FOREIGN KEY (SupplierID) REFERENCES Suppliers (SupplierID)
                ON UPDATE CASCADE
                ON DELETE SET NULL
        )
    `);

    // A sale makes no sense without its product, so deleting a product deletes its sales
    await pool.query(`
        CREATE TABLE IF NOT EXISTS Sales (
            SaleID       INT AUTO_INCREMENT PRIMARY KEY,
            ProductID    INT NOT NULL,
            QuantitySold INT,
            SaleDate     DATE,
            CONSTRAINT fk_sales_product
                FOREIGN KEY (ProductID) REFERENCES Products (ProductID)
                ON UPDATE CASCADE
                ON DELETE CASCADE
        )
    `);
}

module.exports = { pool, initDatabase, DB_NAME };
