-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: bepvang_db
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `menu_categories`
--

DROP TABLE IF EXISTS `menu_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `menu_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu_categories`
--

LOCK TABLES `menu_categories` WRITE;
/*!40000 ALTER TABLE `menu_categories` DISABLE KEYS */;
INSERT INTO `menu_categories` VALUES (1,'Món khai vị',NULL,1),(2,'Món chính',NULL,1),(3,'Món tráng miệng',NULL,1),(4,'Đồ uống',NULL,1),(5,'Lẩu & Nướng',NULL,1);
/*!40000 ALTER TABLE `menu_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `menu_items`
--

DROP TABLE IF EXISTS `menu_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `menu_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `category_id` int NOT NULL,
  `name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `price` decimal(10,2) NOT NULL,
  `original_price` decimal(10,2) DEFAULT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_available` tinyint(1) DEFAULT '1',
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `menu_items_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `menu_categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu_items`
--

LOCK TABLES `menu_items` WRITE;
/*!40000 ALTER TABLE `menu_items` DISABLE KEYS */;
INSERT INTO `menu_items` VALUES (1,1,'Gỏi cuốn tôm thịt','Gỏi cuốn tươi với tôm và thịt heo',35000.00,45000.00,'/uploads/img_1775290364938.jpg',1,'2026-04-13 10:23:10','2026-04-02 08:02:35'),(2,1,'Chả giò chiên giòn','Chả giò nhân thịt chiên vàng giòn',30000.00,NULL,NULL,1,'2026-04-07 10:25:33','2026-04-02 08:02:35'),(3,2,'Cơm tấm sườn bì','Cơm tấm với sườn nướng và bì chả',55000.00,65000.00,'/uploads/img_1775290585387.jpg',1,'2026-04-06 14:49:52','2026-04-02 08:02:35'),(4,2,'Bún bò Huế','Bún bò cay đặc trưng xứ Huế',50000.00,NULL,'/uploads/img_1776075768278.jpg',1,NULL,'2026-04-02 08:02:35'),(5,2,'Lẩu thái hải sản','Lẩu thái chua cay với hải sản tươi',220000.00,250000.00,'/uploads/img_1775290740098.jpg',1,'2026-04-06 14:49:49','2026-04-02 08:02:35'),(6,3,'Chè đậu xanh','Chè đậu xanh nước cốt dừa',20000.00,NULL,'/uploads/img_1776075808789.jpg',1,NULL,'2026-04-02 08:02:35'),(7,3,'Bánh flan caramel','Bánh flan mềm mịn vị caramel',25000.00,NULL,NULL,1,'2026-04-07 10:25:49','2026-04-02 08:02:35'),(8,4,'Nước chanh tươi','Chanh tươi vắt đường cát',15000.00,NULL,NULL,1,'2026-04-07 10:25:58','2026-04-02 08:02:35'),(9,4,'Trà đá','Trà đá mát lạnh',10000.00,NULL,'/uploads/img_1778002292167.jpg',1,NULL,'2026-04-02 08:02:35'),(10,5,'Lẩu cua đồng','Lẩu cua đồng đặc sản miền Tây',200000.00,230000.00,NULL,1,'2026-04-06 14:49:45','2026-04-02 08:02:35'),(11,1,'Gỏi cuốn tôm thịt','Gỏi cuốn tươi với tôm và thịt heo, ăn kèm nước chấm đặc biệt',35000.00,45000.00,'/uploads/img_1775557158160.jpg',1,NULL,'2026-04-05 12:41:52'),(12,1,'Chả giò chiên giòn','Chả giò nhân thịt heo, nấm mèo, miến chiên vàng giòn',30000.00,NULL,'/uploads/img_1776075732044.jpg',1,NULL,'2026-04-05 12:41:52'),(13,1,'Bánh xèo miền Tây','Bánh xèo giòn nhân tôm thịt, ăn kèm rau sống',45000.00,55000.00,'/uploads/img_1775557203965.jpg',1,NULL,'2026-04-05 12:41:52'),(14,1,'Gỏi bò bóp thấu','Gỏi bò tươi trộn với rau thơm và nước mắm chua ngọt',55000.00,NULL,'/uploads/img_1776075699073.jpg',1,NULL,'2026-04-05 12:41:52'),(15,2,'Cơm tấm sườn bì chả','Cơm tấm với sườn nướng, bì và chả trứng',55000.00,65000.00,'/uploads/img_1775486890353.jpg',1,NULL,'2026-04-05 12:41:52'),(16,2,'Bún bò Huế đặc biệt','Bún bò cay nồng đặc trưng xứ Huế với chả cua',50000.00,NULL,NULL,1,'2026-05-10 05:30:23','2026-04-05 12:41:52'),(17,2,'Canh chua cá lóc','Canh chua nấu với cá lóc đồng, me chua và rau thơm',60000.00,NULL,'/uploads/img_1776075710716.jpg',1,NULL,'2026-04-05 12:41:52'),(18,2,'Thịt kho tàu','Thịt heo ba chỉ kho với trứng vịt và nước dừa',65000.00,75000.00,'/uploads/img_1775557359571.jpg',1,NULL,'2026-04-05 12:41:52'),(19,2,'Cá chiên giòn sốt me','Cá chiên giòn ăn kèm sốt me chua ngọt đặc biệt',70000.00,NULL,'/uploads/img_1776075719298.jpg',1,NULL,'2026-04-05 12:41:52'),(20,5,'Lẩu thái hải sản','Lẩu thái chua cay với tôm, mực, nghêu tươi',220000.00,250000.00,'/uploads/img_1775486909957.jpg',1,NULL,'2026-04-05 12:41:52'),(21,5,'Lẩu cua đồng đặc sản','Lẩu cua đồng đặc sản miền Tây với rau đồng',200000.00,230000.00,'/uploads/img_1775486929133.jpg',1,NULL,'2026-04-05 12:41:52'),(22,5,'Lẩu mắm miền Tây','Lẩu mắm thơm nồng với các loại cá đồng tươi',180000.00,NULL,'/uploads/img_1776075742992.jpg',1,NULL,'2026-04-05 12:41:52'),(23,3,'Chè đậu xanh nước cốt dừa','Chè đậu xanh mát lạnh với nước cốt dừa béo ngậy',20000.00,NULL,'/uploads/img_1778002281700.jpg',1,NULL,'2026-04-05 12:41:52'),(24,3,'Bánh flan caramel','Bánh flan mềm mịn với lớp caramel vàng óng',25000.00,NULL,'/uploads/img_1776075753232.jpg',1,NULL,'2026-04-05 12:41:52'),(25,3,'Chè ba màu đặc biệt','Chè ba màu với đậu đỏ, đậu xanh và thạch',22000.00,NULL,'/uploads/img_1778002184012.jpg',1,NULL,'2026-04-05 12:41:52'),(26,4,'Nước chanh tươi','Chanh tươi vắt với đường cát và đá',15000.00,NULL,'/uploads/img_1778002192854.jpg',1,NULL,'2026-04-05 12:41:52'),(27,4,'Trà đá Bếp Vàng','Trà đá đặc biệt của nhà hàng',10000.00,NULL,'/uploads/img_1778002222271.jpg',1,NULL,'2026-04-05 12:41:52'),(28,4,'Nước dừa tươi','Nước dừa tươi nguyên trái mát lạnh',25000.00,NULL,'/uploads/img_1778002202418.jpeg',1,NULL,'2026-04-05 12:41:52'),(29,4,'Sinh tố xoài','Sinh tố xoài Cát Hòa thơm ngon béo ngậy',30000.00,NULL,'/uploads/img_1778002208467.jpg',1,NULL,'2026-04-05 12:41:52');
/*!40000 ALTER TABLE `menu_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `messages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `sender_id` int NOT NULL,
  `receiver_id` int DEFAULT NULL,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_read` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `sender_id` (`sender_id`),
  KEY `receiver_id` (`receiver_id`),
  CONSTRAINT `messages_ibfk_1` FOREIGN KEY (`sender_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `messages_ibfk_2` FOREIGN KEY (`receiver_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `messages`
--

LOCK TABLES `messages` WRITE;
/*!40000 ALTER TABLE `messages` DISABLE KEYS */;
INSERT INTO `messages` VALUES (1,3,NULL,'alo',0,'2026-04-03 11:29:38'),(2,3,3,'Mình cần hỗ trợ gì',0,'2026-04-04 07:07:59'),(3,3,NULL,'mình muốn đặt bàn',0,'2026-04-04 07:08:23'),(4,1,NULL,'alo',0,'2026-04-04 08:02:51'),(5,1,NULL,'bạn muốn gọi gì',0,'2026-04-04 08:03:28'),(6,6,NULL,'alo',0,'2026-04-06 13:24:45'),(7,1,6,'bạn',0,'2026-04-06 14:44:20'),(8,1,6,'cần giúp gì',0,'2026-04-06 14:44:25'),(9,1,6,'mình muốn gọi món',0,'2026-04-06 14:44:55'),(10,4,1,'alo',0,'2026-04-07 10:36:19'),(11,6,1,'helo',0,'2026-04-07 10:36:36'),(12,6,1,'alo',0,'2026-04-13 11:39:17'),(13,1,6,'looo',0,'2026-04-13 11:39:57'),(14,1,3,'alo',0,'2026-05-05 17:36:31'),(15,3,1,'Mình cần đặt bàn',0,'2026-05-09 16:58:18'),(16,1,3,'Bạn cần đặt lúc mấy giờ',0,'2026-05-09 16:58:58'),(17,3,1,'lúc 8h',0,'2026-05-09 16:59:47'),(18,1,3,'Hiện tại lúc đấy bên mình hết bàn rồi. Mong bạn thông cảm',0,'2026-05-09 17:00:21'),(19,3,1,'Vậy để lúc khác',0,'2026-05-09 17:00:38'),(20,3,1,'minh muon dat ban',0,'2026-05-15 04:44:53'),(21,1,3,'banj muoons ddatwkj banf lucs mh',0,'2026-05-15 04:45:09'),(22,3,1,'------------------------------',0,'2026-05-15 04:45:17'),(23,3,1,'-----------------------------',0,'2026-05-15 04:45:22'),(24,3,1,'.',0,'2026-05-15 04:45:42'),(25,3,1,'.                                                                        .',0,'2026-05-15 04:45:49'),(26,3,1,'MÌnh muốn đặt bàn cho 2 người',0,'2026-05-15 14:47:56'),(27,1,3,'Mình đặt lúc mấy giờ vậy bạn',0,'2026-05-15 14:48:23');
/*!40000 ALTER TABLE `messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` int NOT NULL,
  `menu_item_id` int NOT NULL,
  `quantity` int NOT NULL DEFAULT '1',
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `order_id` (`order_id`),
  KEY `menu_item_id` (`menu_item_id`),
  CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`menu_item_id`) REFERENCES `menu_items` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=38 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,1,1,2,35000.00),(2,1,3,1,55000.00),(3,2,1,1,35000.00),(4,3,11,1,35000.00),(5,3,13,1,45000.00),(6,4,11,1,35000.00),(7,4,13,1,45000.00),(8,4,20,1,220000.00),(9,5,15,1,55000.00),(10,5,16,1,50000.00),(11,5,21,1,200000.00),(12,6,13,1,45000.00),(13,6,15,1,55000.00),(14,7,14,1,55000.00),(15,7,18,1,65000.00),(16,8,11,1,35000.00),(17,9,11,1,35000.00),(18,10,12,1,30000.00),(19,11,11,1,35000.00),(20,11,13,1,45000.00),(21,12,11,1,35000.00),(22,12,13,1,45000.00),(23,12,15,1,55000.00),(24,13,13,1,45000.00),(25,13,15,1,55000.00),(26,14,11,1,35000.00),(27,15,12,1,30000.00),(28,16,11,1,35000.00),(29,16,13,1,45000.00),(30,17,11,1,35000.00),(31,17,13,1,45000.00),(32,18,11,1,35000.00),(33,19,14,1,55000.00),(34,19,17,1,60000.00),(35,20,11,1,35000.00),(36,21,13,1,45000.00),(37,21,15,1,55000.00);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_code` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` int DEFAULT NULL,
  `table_id` int DEFAULT NULL,
  `voucher_id` int DEFAULT NULL,
  `booking_date` date NOT NULL,
  `booking_time` time NOT NULL,
  `guest_count` int NOT NULL,
  `status` enum('pending','wait_deposit','deposited','expired_deposit','wait_full_payment','completed','cancelled') COLLATE utf8mb4_unicode_ci DEFAULT 'wait_deposit',
  `payment_method` enum('online','at_restaurant') COLLATE utf8mb4_unicode_ci DEFAULT 'at_restaurant',
  `subtotal` decimal(10,2) DEFAULT '0.00',
  `discount_amount` decimal(10,2) DEFAULT '0.00',
  `tax_amount` decimal(10,2) DEFAULT '0.00',
  `total_price` decimal(10,2) DEFAULT '0.00',
  `deposit_amount` decimal(10,2) DEFAULT '0.00',
  `deposit_paid` tinyint(1) DEFAULT '0',
  `note` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `momo_order_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `order_code` (`order_code`),
  KEY `user_id` (`user_id`),
  KEY `table_id` (`table_id`),
  KEY `voucher_id` (`voucher_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`table_id`) REFERENCES `restaurant_tables` (`id`) ON DELETE SET NULL,
  CONSTRAINT `orders_ibfk_3` FOREIGN KEY (`voucher_id`) REFERENCES `vouchers` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,'BVUALT8650',2,NULL,NULL,'2026-04-10','18:00:00',4,'cancelled','at_restaurant',125000.00,0.00,12500.00,137500.00,45375.00,0,'Bàn gần cửa sổ','2026-04-02 08:07:50',NULL),(2,'BVM8SQU1ST',3,1,NULL,'2026-04-05','18:29:00',2,'completed','online',35000.00,0.00,3500.00,38500.00,12705.00,1,NULL,'2026-04-03 11:29:28',NULL),(3,'BVG21U0HY2',6,1,NULL,'2026-04-06','20:19:00',1,'cancelled','at_restaurant',80000.00,0.00,8000.00,88000.00,29040.00,1,NULL,'2026-04-06 13:19:41',NULL),(4,'BVROEPKQ94',6,NULL,2,'2026-04-06','20:20:00',2,'cancelled','at_restaurant',300000.00,60000.00,24000.00,264000.00,87120.00,0,NULL,'2026-04-06 13:21:48',NULL),(5,'BVXFISJAZP',6,NULL,NULL,'2026-04-06','22:04:00',2,'completed','at_restaurant',305000.00,0.00,30500.00,335500.00,110715.00,1,NULL,'2026-04-06 15:04:46',NULL),(6,'BV76VVX71P',6,NULL,NULL,'2026-04-07','17:06:00',2,'completed','at_restaurant',100000.00,0.00,10000.00,110000.00,36300.00,1,NULL,'2026-04-07 10:06:34',NULL),(7,'BVWXV4SPQ1',6,1,NULL,'2026-04-11','22:14:00',2,'completed','online',120000.00,0.00,12000.00,132000.00,43560.00,1,NULL,'2026-04-11 15:14:26',NULL),(8,'BVH4IR5541',6,NULL,NULL,'2026-04-12','22:24:00',2,'wait_deposit','at_restaurant',35000.00,0.00,3500.00,38500.00,12705.00,0,NULL,'2026-04-11 15:24:59',NULL),(9,'BV3BTXUKNK',6,NULL,NULL,'2026-04-11','22:25:00',2,'wait_deposit','at_restaurant',35000.00,0.00,3500.00,38500.00,12705.00,0,NULL,'2026-04-11 15:25:52',NULL),(10,'BV13CM5ER5',6,NULL,NULL,'2026-04-13','02:07:00',2,'wait_deposit','at_restaurant',30000.00,0.00,3000.00,33000.00,10890.00,0,NULL,'2026-04-11 19:08:59',NULL),(11,'BVTHNJPPC8',6,1,NULL,'2026-04-14','17:24:00',2,'cancelled','online',80000.00,0.00,8000.00,88000.00,29040.00,1,NULL,'2026-04-13 10:24:45',NULL),(12,'BV4M3IN97O',6,2,NULL,'2026-04-14','18:27:00',2,'completed','online',135000.00,0.00,13500.00,148500.00,49005.00,1,NULL,'2026-04-13 11:27:28',NULL),(13,'BVCBZZVU8M',3,2,NULL,'2026-04-17','17:19:00',3,'completed','online',100000.00,0.00,10000.00,110000.00,36300.00,1,NULL,'2026-04-14 10:19:57',NULL),(14,'BVQOWHVJSA',3,1,NULL,'2026-04-14','20:48:00',2,'cancelled','online',35000.00,0.00,3500.00,38500.00,12705.00,1,' | momo_order_id:BV_BVQOWHVJSA_1776175000971 | momo_order_id:BV_BVQOWHVJSA_1776175030092 | momo_order_id:BV_BVQOWHVJSA_1776175039200 | momo_order_id:BV_BVQOWHVJSA_1776175048829 | momo_order_id:BV_BVQOWHVJSA_1776175064477 | momo_order_id:BV_BVQOWHVJSA_1776175538137 | momo_order_id:BV_BVQOWHVJSA_1776175589107 | momo_order_id:BV_BVQOWHVJSA_1776175671657 | momo_order_id:BV_BVQOWHVJSA_1776354015997 | momo_order_id:BV_BVQOWHVJSA_1776357766568 | momo_order_id:BV_BVQOWHVJSA_1776357796147','2026-04-14 13:45:38',NULL),(15,'BVL1JTBY85',3,2,NULL,'2026-04-16','23:50:00',2,'cancelled','online',30000.00,0.00,3000.00,33000.00,10890.00,1,' | momo_order_id:BV_BVL1JTBY85_1776358250863','2026-04-16 16:50:38',NULL),(16,'BVS741ARPU',3,NULL,NULL,'2026-05-07','00:34:00',2,'cancelled','online',80000.00,0.00,8000.00,88000.00,29040.00,1,NULL,'2026-05-05 17:34:18','BV_BVS741ARPU_1778002477319'),(17,'BV658OKRRR',3,1,NULL,'2026-05-07','12:06:00',2,'completed','online',80000.00,0.00,8000.00,88000.00,29040.00,1,NULL,'2026-05-06 05:07:11','BV_BV658OKRRR_1778044055297'),(18,'BVKF3O6C1R',3,NULL,NULL,'2026-05-07','13:28:00',2,'cancelled','online',35000.00,0.00,3500.00,38500.00,12705.00,0,NULL,'2026-05-06 06:28:50','BV_BVKF3O6C1R_1778048941522'),(19,'BVJ1S0QFK0',3,NULL,NULL,'2026-05-09','23:39:00',2,'deposited','online',115000.00,0.00,11500.00,126500.00,41745.00,1,NULL,'2026-05-09 16:40:06','BV_BVJ1S0QFK0_1778854946741'),(20,'BVF28BQHMS',3,NULL,NULL,'2026-05-11','19:41:00',2,'cancelled','online',35000.00,0.00,3500.00,38500.00,12705.00,0,NULL,'2026-05-10 12:42:59','BV_BVF28BQHMS_1778753267155'),(21,'BV91NCAEWR',3,1,NULL,'2026-05-15','21:41:00',2,'deposited','online',100000.00,0.00,10000.00,110000.00,36300.00,1,NULL,'2026-05-15 14:42:16','BV_BV91NCAEWR_1778856159786');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `otp_codes`
--

DROP TABLE IF EXISTS `otp_codes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `otp_codes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `otp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('register','login','reset_password') COLLATE utf8mb4_unicode_ci DEFAULT 'login',
  `is_used` tinyint(1) DEFAULT '0',
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_email` (`email`),
  KEY `idx_expires` (`expires_at`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `otp_codes`
--

LOCK TABLES `otp_codes` WRITE;
/*!40000 ALTER TABLE `otp_codes` DISABLE KEYS */;
INSERT INTO `otp_codes` VALUES (4,'dotuananh472004@gmail.com','205681','login',1,'2026-05-08 09:59:57','2026-05-08 02:54:57'),(8,'dotuananh472004@gmail.com','138848','login',1,'2026-05-15 20:50:58','2026-05-15 13:45:58'),(17,'dotuananh472004@gmail.com','150503','login',1,'2026-05-15 21:21:28','2026-05-15 14:16:28'),(18,'dotuananh472004@gmail.com','508376','login',1,'2026-05-15 21:22:22','2026-05-15 14:17:21'),(19,'dotuananh472004@gmail.com','371075','login',1,'2026-05-15 21:44:09','2026-05-15 14:39:09'),(20,'dotuananh472004@gmail.com','912229','reset_password',1,'2026-05-15 21:44:53','2026-05-15 14:39:53');
/*!40000 ALTER TABLE `otp_codes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `permissions`
--

DROP TABLE IF EXISTS `permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `permissions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `permissions`
--

LOCK TABLES `permissions` WRITE;
/*!40000 ALTER TABLE `permissions` DISABLE KEYS */;
INSERT INTO `permissions` VALUES (1,'manage_menu','Quản lý thực đơn'),(2,'manage_orders','Quản lý đơn đặt bàn'),(3,'manage_users','Quản lý khách hàng'),(4,'manage_vouchers','Quản lý voucher'),(5,'manage_tables','Quản lý bàn ăn'),(6,'manage_posts','Quản lý bài viết'),(7,'manage_reviews','Duyệt đánh giá'),(8,'manage_messages','Xem & trả lời tin nhắn'),(9,'manage_roles','Quản lý vai trò & quyền');
/*!40000 ALTER TABLE `permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `post_categories`
--

DROP TABLE IF EXISTS `post_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `post_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `post_categories`
--

LOCK TABLES `post_categories` WRITE;
/*!40000 ALTER TABLE `post_categories` DISABLE KEYS */;
INSERT INTO `post_categories` VALUES (1,'Tin tức','tin-tuc'),(2,'Mẹo hay','meo-hay'),(3,'Món ngon','mon-ngon'),(4,'Sự kiện','su-kien');
/*!40000 ALTER TABLE `post_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `posts`
--

DROP TABLE IF EXISTS `posts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `posts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `category_id` int DEFAULT NULL,
  `author_id` int DEFAULT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content` longtext COLLATE utf8mb4_unicode_ci,
  `thumbnail` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('draft','published') COLLATE utf8mb4_unicode_ci DEFAULT 'draft',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `category_id` (`category_id`),
  KEY `author_id` (`author_id`),
  CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `post_categories` (`id`) ON DELETE SET NULL,
  CONSTRAINT `posts_ibfk_2` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `posts`
--

LOCK TABLES `posts` WRITE;
/*!40000 ALTER TABLE `posts` DISABLE KEYS */;
INSERT INTO `posts` VALUES (1,3,1,'Bí quyết nấu lẩu cua đồng ngon đúng vị','bi-quyet-nau-lau-cua-dong-ngon-dung-vi-1','Cách bước nấu lẩu\r\nCua đồng rửa sạch, gỡ mai và lấy gạch bỏ ra chén riêng, phần cua đem xay nhuyễn.\r\nXương ống rửa sạch, sau đó chần sơ xương ống qua nước sôi khoảng 5 phút.\r\nCà chua rửa sạch, cắt múi cau. Đậu hũ cắt thành từng miếng cho vừa ăn.\r\nCho 2 lít nước với xương ống, 2 củ hành tím vào nồi, hầm lửa nhỏ khoảng 3 tiếng để lấy nước dùng.\r\nĐun nóng dầu ăn rồi cho thêm tỏi và hành tím băm nhuyễn đảo đều phi thơm. Sau đó, cho phần gạch cua vào xào khoảng 5 phút.\r\nCho 700ml nước dùng xương ống vào phần cua đã xay rồi ray nước cho vào nồi. Thêm một ít muối vào và đun sôi, khi thấy nước sôi thì vớt lớp riêu cua trên bề mặt ra riêng.\r\nĐun nóng dầu ăn rồi thêm hành tím băm phi thơm, sau đó thêm cà chua, đường, và sả vào xào.\r\nCho nước hầm xương, nước riêu cua, phần gạch cua, đậu hũ vào nấu sôi rồi nêm nếm lại gia vị sao cho vừa ăn.','/uploads/img_1775291231928.jpg','published','2026-04-03 10:58:32'),(2,2,1,'Mẹo chọn hải sản tươi ngon khi đi chợ','meo-chon-hai-san-tuoi-ngon-khi-di-cho-1','Để chọn được hải sản tươi ngon, bạn cần lưu ý...','/uploads/img_1776081350974.jpg','published','2026-04-03 10:58:32'),(3,3,1,'Top 5 món ăn đặc sản miền Tây không thể bỏ qua','top-5-mon-an-dac-san-mien-tay-1','Miền Tây Nam Bộ nổi tiếng với nhiều món ăn dân dã...','/uploads/img_1776081042907.jpg','published','2026-04-03 10:58:32'),(4,1,1,'Bếp Vàng khai trương chi nhánh mới tại Hải Phòng','bep-vang-khai-truong-chi-nhanh-moi-tai-hai-phong-1','Nhà hàng Bếp Vàng vui mừng thông báo khai trương...',NULL,'draft','2026-04-03 10:58:32'),(5,2,1,'Cách làm nước chấm ngon cho từng loại món','cach-lam-nuoc-cham-ngon-cho-tung-loai-mon-1','Nước chấm là linh hồn của nhiều món ăn Việt Nam...','/uploads/img_1776081138923.jpg','published','2026-04-03 10:58:32');
/*!40000 ALTER TABLE `posts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `restaurant_tables`
--

DROP TABLE IF EXISTS `restaurant_tables`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `restaurant_tables` (
  `id` int NOT NULL AUTO_INCREMENT,
  `table_number` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `capacity` int NOT NULL,
  `status` enum('available','occupied','reserved') COLLATE utf8mb4_unicode_ci DEFAULT 'available',
  `description` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `table_number` (`table_number`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `restaurant_tables`
--

LOCK TABLES `restaurant_tables` WRITE;
/*!40000 ALTER TABLE `restaurant_tables` DISABLE KEYS */;
INSERT INTO `restaurant_tables` VALUES (1,'B01',2,'available',NULL),(2,'B02',4,'available',NULL),(3,'B03',4,'available',NULL),(4,'B04',6,'available',NULL),(5,'B05',6,'available',NULL),(6,'B06',8,'available',NULL),(7,'B07',8,'available',NULL),(8,'B08',10,'available',NULL);
/*!40000 ALTER TABLE `restaurant_tables` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `order_id` int DEFAULT NULL,
  `rating` tinyint NOT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci,
  `status` enum('pending','approved','rejected') COLLATE utf8mb4_unicode_ci DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `order_id` (`order_id`),
  CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE SET NULL,
  CONSTRAINT `reviews_chk_1` CHECK ((`rating` between 1 and 5))
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
INSERT INTO `reviews` VALUES (1,6,6,5,'Tuyệt vời','approved','2026-04-07 10:17:06'),(2,6,12,5,'Quán phục vụ nhiệt tình chu đáo\n','approved','2026-04-13 11:47:25');
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role_permissions`
--

DROP TABLE IF EXISTS `role_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `role_permissions` (
  `role_id` int NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`role_id`,`permission_id`),
  KEY `permission_id` (`permission_id`),
  CONSTRAINT `role_permissions_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `role_permissions_ibfk_2` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_permissions`
--

LOCK TABLES `role_permissions` WRITE;
/*!40000 ALTER TABLE `role_permissions` DISABLE KEYS */;
INSERT INTO `role_permissions` VALUES (1,1),(2,1),(1,2),(2,2),(1,3),(1,4),(1,5),(2,5),(1,6),(1,7),(2,7),(1,8),(2,8),(1,9);
/*!40000 ALTER TABLE `role_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'admin','Toàn quyền hệ thống','2026-03-31 09:10:10'),(2,'staff','Nhân viên nhà hàng','2026-03-31 09:10:10'),(3,'customer','Khách hàng','2026-03-31 09:10:10');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `role_id` int NOT NULL DEFAULT '3',
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `avatar` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `phone` (`phone`),
  KEY `role_id` (`role_id`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,1,'Admin Bếp Vàng','admin@bepvang.com','0900000000','$2b$10$O57kR9kOIf2MIXkj9v3Z4uPWUt.CPdTe5dsQWhBUPOSigMaZrz8ci',NULL,1,'2026-03-31 09:10:10'),(2,3,'Nguyễn Văn A','test@gmail.com','0901234567','$2b$10$V1yC9XbTe6jU/rreH.7J5ua1lwoiGnV.mNFgYucPBNjRPEWOHw7..',NULL,1,'2026-04-02 07:26:47'),(3,3,'Đỗ Tuấn Anh','dotuananh472004@gmail.com','0348052465','$2b$10$wZM1M3mDhB8aYwQ0YuckNux4PWJR6jM2tHxOtJGjPuzXsvDSpSjZ.','/uploads/avatar_1779774458427.png',1,'2026-04-03 11:13:59'),(4,2,'Nguyễn Thị Staff','staff@bepvang.com','0911111111','$2b$10$2bDPre4DN0XSlk6jPbBfFO2NJ6W1zwGGVdhCuPjc4Cem88UX4pkhq',NULL,1,'2026-04-05 12:41:52'),(5,3,'Trần Văn Khách','khach@gmail.com','0922222222','$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lHHG',NULL,1,'2026-04-05 12:41:52'),(6,3,'Anh','an@gmail.com','0234567890','$2b$10$Y.xX/mm91Z1R6PJeSyINQO0Keyph6uy6Kf7Lyiyw.UlCtcAg878Wa',NULL,1,'2026-04-06 13:12:11');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vouchers`
--

DROP TABLE IF EXISTS `vouchers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vouchers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `discount_type` enum('percent','fixed') COLLATE utf8mb4_unicode_ci NOT NULL,
  `discount_value` decimal(10,2) NOT NULL,
  `min_order_value` decimal(10,2) DEFAULT '0.00',
  `max_uses` int DEFAULT NULL,
  `used_count` int DEFAULT '0',
  `start_date` datetime DEFAULT NULL,
  `expires_at` datetime DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vouchers`
--

LOCK TABLES `vouchers` WRITE;
/*!40000 ALTER TABLE `vouchers` DISABLE KEYS */;
INSERT INTO `vouchers` VALUES (1,'KHAITUONG','percent',10.00,100000.00,100,0,'2026-03-31 09:10:00','2026-04-30 09:10:00',1,'2026-03-31 09:10:10'),(2,'BEPVANG20','percent',20.00,200000.00,49,1,'2026-03-31 09:10:00','2026-04-30 09:10:00',1,'2026-03-31 09:10:10'),(3,'GIAMGIA50','fixed',50000.00,150000.00,30,0,'2026-03-31 16:10:10','2026-04-15 16:10:10',1,'2026-03-31 09:10:10');
/*!40000 ALTER TABLE `vouchers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'bepvang_db'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-28 13:12:51
