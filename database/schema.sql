-- =========================================================
-- Smart e-Gram Panchayat Portal - Database Schema (MySQL 8)
-- =========================================================

CREATE DATABASE IF NOT EXISTS panchayat_portal;
USE panchayat_portal;

-- ---------------------------------------------------------
-- USERS TABLE (Sarpanch / Admin / Staff login)
-- ---------------------------------------------------------
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    username VARCHAR(60) NOT NULL UNIQUE,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,           -- BCrypt hashed
    phone VARCHAR(15),
    role ENUM('SARPANCH','ADMIN','STAFF') NOT NULL DEFAULT 'STAFF',
    village_name VARCHAR(120),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------
-- CITIZENS TABLE (Public users who register on the portal)
-- ---------------------------------------------------------
CREATE TABLE citizens (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    username VARCHAR(60) NOT NULL UNIQUE,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address VARCHAR(255),
    aadhar_number VARCHAR(20) UNIQUE,
    village_name VARCHAR(120),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------
-- COMPLAINTS TABLE
-- ---------------------------------------------------------
CREATE TABLE complaints (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    citizen_id BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    category ENUM('WATER','ROAD','ELECTRICITY','SANITATION','STREETLIGHT','OTHER') DEFAULT 'OTHER',
    status ENUM('PENDING','IN_PROGRESS','RESOLVED','REJECTED') DEFAULT 'PENDING',
    remarks VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (citizen_id) REFERENCES citizens(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------
-- CERTIFICATE REQUESTS TABLE (Birth / Death Certificates)
-- ---------------------------------------------------------
CREATE TABLE certificate_requests (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    citizen_id BIGINT NOT NULL,
    certificate_type ENUM('BIRTH','DEATH') NOT NULL,
    applicant_name VARCHAR(120) NOT NULL,
    date_of_event DATE NOT NULL,
    place_of_event VARCHAR(150),
    father_or_spouse_name VARCHAR(120),
    mother_name VARCHAR(120),
    status ENUM('PENDING','APPROVED','REJECTED','ISSUED') DEFAULT 'PENDING',
    certificate_number VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (citizen_id) REFERENCES citizens(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------
-- TAX PAYMENTS TABLE
-- ---------------------------------------------------------
CREATE TABLE tax_payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    citizen_id BIGINT NOT NULL,
    tax_type ENUM('PROPERTY','WATER','SANITATION','OTHER') DEFAULT 'PROPERTY',
    amount DECIMAL(10,2) NOT NULL,
    financial_year VARCHAR(9) NOT NULL,        -- e.g. 2025-2026
    payment_status ENUM('PENDING','PAID','FAILED') DEFAULT 'PENDING',
    transaction_id VARCHAR(100),
    payment_date TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (citizen_id) REFERENCES citizens(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------
-- VILLAGE NOTICE BOARD TABLE
-- ---------------------------------------------------------
CREATE TABLE notices (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    posted_by BIGINT NOT NULL,
    is_important BOOLEAN DEFAULT FALSE,
    valid_till DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (posted_by) REFERENCES users(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------
-- NOTIFICATIONS LOG TABLE (SMS / Email)
-- ---------------------------------------------------------
CREATE TABLE notification_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    recipient VARCHAR(150) NOT NULL,
    channel ENUM('SMS','EMAIL') NOT NULL,
    message TEXT NOT NULL,
    status ENUM('SENT','FAILED') DEFAULT 'SENT',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------
-- Seed default admin (password = Admin@123, BCrypt hash below)
-- ---------------------------------------------------------
INSERT INTO users (full_name, username, email, password, phone, role, village_name)
VALUES ('Portal Admin', 'admin', 'admin@panchayat.gov.in',
'$2a$10$D9m8V3E4l6IuQ1e0aRZbYOZs2z2xkGx3q8y2m9pXG1sVYFvXbF7Ce',
'9999999999', 'ADMIN', 'HQ');
-- NOTE: Update this hash after first login using /api/auth/register endpoint,
-- or generate your own BCrypt hash for a known password.
