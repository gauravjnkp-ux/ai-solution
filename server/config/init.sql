-- Run this script to set up the database
-- psql -U postgres -f init.sql

CREATE DATABASE ai_solutions_g;

\c ai_solutions_g;

-- Inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company_name VARCHAR(200) NOT NULL,
  country VARCHAR(100) NOT NULL,
  job_title VARCHAR(200) NOT NULL,
  job_details TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Admins table
CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert default admin (password: admin123)
-- The server will hash this on first run via the seed script
-- Or run: INSERT INTO admins (username, password_hash) VALUES ('admin', '$2a$10$...');
-- Use the /api/admin/seed endpoint once (development only) to create the default admin
