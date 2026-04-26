CREATE DATABASE IF NOT EXISTS study_creatures;
USE `study_creatures`;


-- CREATE TABLES
CREATE TABLE User (
    UserID    INT PRIMARY KEY AUTO_INCREMENT,
    Username  VARCHAR(100) NOT NULL,
    Email     VARCHAR(100) NOT NULL,
    JoinDate  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Creature (
    CreatureID  INT PRIMARY KEY AUTO_INCREMENT,
    Name        VARCHAR(100) NOT NULL,
    Type        VARCHAR(50) NOT NULL,
    Rarity      ENUM('Common', 'Rare', 'Legendary') NOT NULL,
    Description VARCHAR(255),
    SpriteFile  VARCHAR(100)
);

CREATE TABLE User_Creature (
    UserCreatureID  INT PRIMARY KEY AUTO_INCREMENT,
    UserID          INT NOT NULL,
    CreatureID      INT NOT NULL,
    Nickname        VARCHAR(100),
    Hunger          INT DEFAULT 100,
    Happiness       INT DEFAULT 100,
    Cleanliness     INT DEFAULT 100,
    ObtainedDate    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID)     REFERENCES User(UserID),
    FOREIGN KEY (CreatureID) REFERENCES Creature(CreatureID)
);

CREATE TABLE Item (
    ItemID        INT PRIMARY KEY AUTO_INCREMENT,
    ItemName      VARCHAR(100) NOT NULL,
    Category      ENUM('Food', 'Accessory') NOT NULL,
    Description   VARCHAR(255),
    SatietyValue  INT DEFAULT 0,
    Rarity        ENUM('Common', 'Rare', 'Legendary') DEFAULT 'Common'
);

CREATE TABLE User_Inventory (
    InventoryID   INT PRIMARY KEY AUTO_INCREMENT,
    UserID        INT NOT NULL,
    ItemID        INT NOT NULL,
	SpeechID	  INT NOT NULL,
    Quantity      INT DEFAULT 1,
    ObtainedDate  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES User(UserID),
    FOREIGN KEY (ItemID) REFERENCES Item(ItemID),
	FOREIGN KEY (speechID) REFERENCES Speech(SpeechID)
);

CREATE TABLE Speech (
	SpeechID INT PRIMARY KEY AUTO_INCREMENT,
    SpeechText VARCHAR(100) NOT NULL
);

-- INSERT DATA
INSERT INTO Speech (SpeechText) VALUES 
('Hello'), ('Study Hard!'), ('You got this!'), ('Work on your assignments'), 
('Hi!'),('Study for your exam!'),('...'),('Yahoo!'),
('Pog'),('Great Job'),('Feed me'),('Put accessory on me'),
('Wash ma belly'),('Yipeee!'),('Check your assignments'),('How are you doing?'),
('You are the best!'),('Whats on your mind'),('Keep working hard!'), ('Wahoo!');

INSERT INTO User (Username, Email) VALUES 
-- ('kai_sze',   'kai.sze@school.edu'),
-- ('seb_reyna', 'sebastian.reyna@school.edu'),
-- ('mehak_s',   'mehak.shafiq@school.edu'),
('test01', 'test01@school.edu'),
('test02', 'test02@school.edu'),
('test03', 'test03@school.edu'),
('test04', 'test04@school.edu'),
('test05', 'test05@school.edu'),
('test06', 'test06@school.edu'),
('test07', 'test07@school.edu'),
('test08', 'test08@school.edu'),
('test09', 'test09@school.edu'),
('test10', 'test10@school.edu'),
('test11', 'test11@school.edu'),
('test12', 'test12@school.edu'),
('test13', 'test13@school.edu'),
('test14', 'test14@school.edu'),
('test15', 'test15@school.edu'),
('test16', 'test16@school.edu'),
('test17', 'test17@school.edu'),
('test18', 'test18@school.edu'),
('test19', 'test17@school.edu'),
('test20', 'test20@school.edu');




INSERT INTO Creature (Name, Type, Rarity, Description, SpriteFile)
VALUES
('fire',  'Fire',  'Common',    'A warm little fire creature.', ''),
('water', 'Water', 'Rare',      'A bubbly water creature.',     ''),
('grass', 'Grass', 'Legendary', 'A rare plant creature.',       '');

INSERT INTO Item (ItemName, Category, Description, SatietyValue, Rarity)
VALUES
('Berry Snack',  'Food',      'A sweet berry.',           20, 'Common'),
('Candy',  'Food',      'A sweet.',           10, 'Common'),
('Beef',  'Food',      'Meat',           20, 'Common'),
('Fries',  'Food',      'A french fry.',           5, 'Common'),
('Golden Apple', 'Food',      'Boosts mood.',             40, 'Rare'),
('Lolipop', 'Food',      'Boosts mood.',       100, 'Legendary'),
('Tiny Hat',     'Accessory', 'A cute mini top hat.',      0, 'Common'),
('Big Hat',     'Accessory', 'A cute big top hat.',      0, 'Common'),
('Pinwheel',     'Accessory', 'A cute pinwheel.',      0, 'Common'),
('Shoes',     'Accessory', 'Glasses.',      0, 'Common'),
('Shirt',     'Accessory', 'A shirt.',      0, 'Rare'),
('Crown',        'Accessory', 'A royal crown.',            0, 'Legendary'),
('Soap Bar',     'Accessory', 'Keeps creature clean.',     0, 'Common');

-- There will be alot of entries based off different combinations made, so will just focus on one
-- Specifically user id 1 for now and item 1, due to how many combinations, which are needed
-- 
INSERT INTO User_Inventory(UserID, ItemID, SpeechID, Quantity)
VALUES
(1, 1, 1, 2),
(1, 1, 1, 1),
(1, 1, 2, 2),
(1, 1, 4, 2),
(1, 1, 5, 2),
(1, 1, 6, 2),
(1, 1, 7, 2),
(1, 1, 8, 2),
(1, 1, 9, 2),
(1, 1, 10, 2),
(1, 1, 11, 2),
(1, 1, 12, 2),
(1, 1, 13, 2),
(1, 1, 14, 2),
(1, 1, 15, 2),
(1, 1, 16, 2),
(1, 1, 17, 2),
(1, 1, 18, 2),
(1, 1, 19, 2),
(1, 1, 20, 3);


-- Select statements

SELECT * FROM creature;
SELECT * FROM item;
SELECT * FROM user;
SELECT * FROM user_creature;
SELECT * FROM user_inventory;
SELECT * FROM speech;

DROP TABLE user_inventory;

ALTER TABLE user_invetory
ADD SpeechID INT;

SHOW TABLES FROM study_creatures;




