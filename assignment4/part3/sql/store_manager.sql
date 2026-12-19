-- Q14 – Q16: the store_manager MySQL user.
-- Run as root (or any user with CREATE USER and GRANT OPTION):
--   mysql -u root -p < sql/store_manager.sql
-- The same steps are also available as admin endpoints under /admin.

-- Q14: create the user and grant SELECT, INSERT, UPDATE on all tables of retail_store.
-- Change the password before running this.
CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'Change_Me_123!';
GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';

-- Q15: revoke the UPDATE permission
REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost';

-- Q16: grant DELETE on the Sales table only
GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost';

-- Check the result:
SHOW GRANTS FOR 'store_manager'@'localhost';
-- GRANT USAGE ON *.* TO `store_manager`@`localhost`
-- GRANT SELECT, INSERT ON `retail_store`.* TO `store_manager`@`localhost`
-- GRANT DELETE ON `retail_store`.`Sales` TO `store_manager`@`localhost`
