-- Part 2: relational schema mapped from the User – Own – Product ERD

CREATE DATABASE IF NOT EXISTS assignment4_part2;
USE assignment4_part2;

-- Strong entity User. userName is composite, so its parts (firstName, lastName)
-- become plain columns. email is underlined in the ERD, so it is a unique key.
CREATE TABLE Users (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    email     VARCHAR(255) NOT NULL UNIQUE,
    firstName VARCHAR(50)  NOT NULL,
    lastName  VARCHAR(50)  NOT NULL,
    role      ENUM('user', 'admin') NOT NULL DEFAULT 'user',
    password  VARCHAR(255) NOT NULL
);

-- phone is multi-valued (double oval), so it gets its own table:
-- one row per phone, keyed by (userId, phone).
CREATE TABLE UserPhones (
    userId INT         NOT NULL,
    phone  VARCHAR(20) NOT NULL,
    PRIMARY KEY (userId, phone),
    CONSTRAINT fk_userphones_user
        FOREIGN KEY (userId) REFERENCES Users (id)
        ON DELETE CASCADE
);

-- Strong entity Product. Own is 1 : N (one user owns many products),
-- so the foreign key goes on the N side: Products.userId.
CREATE TABLE Products (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    name      VARCHAR(255)   NOT NULL,
    price     DECIMAL(10, 2) NOT NULL,
    stock     INT            NOT NULL DEFAULT 0,
    isDeleted BOOLEAN        NOT NULL DEFAULT FALSE,
    userId    INT,
    CONSTRAINT fk_products_user
        FOREIGN KEY (userId) REFERENCES Users (id)
        ON DELETE SET NULL
);
