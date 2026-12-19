-- Every SQL statement the API runs, in one place, for reading or for running by hand.
-- The API runs the same statements itself (see src/db.js and src/routes/).

-- Q1: database and tables
CREATE DATABASE IF NOT EXISTS retail_store;
USE retail_store;

CREATE TABLE IF NOT EXISTS Suppliers (
    SupplierID    INT AUTO_INCREMENT PRIMARY KEY,
    SupplierName  TEXT,
    ContactNumber TEXT
);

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
);

CREATE TABLE IF NOT EXISTS Sales (
    SaleID       INT AUTO_INCREMENT PRIMARY KEY,
    ProductID    INT NOT NULL,
    QuantitySold INT,
    SaleDate     DATE,
    CONSTRAINT fk_sales_product
        FOREIGN KEY (ProductID) REFERENCES Products (ProductID)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- Q5: structure changes
ALTER TABLE Products ADD COLUMN Category VARCHAR(100);
ALTER TABLE Products DROP COLUMN Category;
ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15);
ALTER TABLE Products MODIFY ProductName TEXT NOT NULL;

-- Q6: sample data
INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES ('FreshFoods', '01001234567');

INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
SELECT p.ProductName, p.Price, p.StockQuantity, s.SupplierID
FROM (
    SELECT 'Milk' AS ProductName, 15.00 AS Price, 50 AS StockQuantity
    UNION ALL SELECT 'Bread', 10.00, 30
    UNION ALL SELECT 'Eggs', 20.00, 40
) AS p
CROSS JOIN (SELECT SupplierID FROM Suppliers WHERE SupplierName = 'FreshFoods' LIMIT 1) AS s;

INSERT INTO Sales (ProductID, QuantitySold, SaleDate)
SELECT ProductID, 2, '2025-05-20' FROM Products WHERE ProductName = 'Milk';

-- Q7: Bread costs 25.00
UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread';

-- Q8: delete Eggs
DELETE FROM Products WHERE ProductName = 'Eggs';

-- Q9: total quantity sold for each product
SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
FROM Products p
LEFT JOIN Sales s ON s.ProductID = p.ProductID
GROUP BY p.ProductID
ORDER BY TotalQuantitySold DESC, p.ProductID;

-- Q10: product(s) with the highest stock
SELECT * FROM Products
WHERE StockQuantity = (SELECT MAX(StockQuantity) FROM Products);

-- Q11: suppliers whose names start with F
SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%';

-- Q12: products that have never been sold
SELECT p.*
FROM Products p
LEFT JOIN Sales s ON s.ProductID = p.ProductID
WHERE s.SaleID IS NULL;

-- Q13: all sales with the product name
SELECT s.SaleID, p.ProductName, s.QuantitySold, s.SaleDate
FROM Sales s
INNER JOIN Products p ON p.ProductID = s.ProductID
ORDER BY s.SaleDate, s.SaleID;

-- Q14 – Q16: see store_manager.sql
