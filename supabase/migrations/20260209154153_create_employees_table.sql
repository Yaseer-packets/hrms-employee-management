/*
  # Create employees table for HRMS Lite

  1. New Tables
    - `employees`
      - `id` (uuid, primary key) - Unique identifier
      - `employee_id` (text, unique, not null) - Employee number/code
      - `first_name` (text, not null) - First name
      - `last_name` (text, not null) - Last name
      - `email` (text, unique, not null) - Email address
      - `phone` (text) - Phone number
      - `department` (text, not null) - Department name
      - `position` (text, not null) - Job title/position
      - `date_of_joining` (date, not null) - Date employee joined
      - `salary` (numeric) - Employee salary
      - `status` (text, not null) - Employment status (active/inactive)
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp
  
  2. Security
    - Enable RLS on `employees` table
    - Add policy for authenticated users to read all employees
    - Add policy for authenticated users to insert new employees
    - Add policy for authenticated users to update employees
    - Add policy for authenticated users to delete employees
  
  3. Indexes
    - Index on employee_id for faster lookups
    - Index on email for faster searches
    - Index on department for filtering
*/

CREATE TABLE IF NOT EXISTS employees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id text UNIQUE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text,
  department text NOT NULL,
  position text NOT NULL,
  date_of_joining date NOT NULL,
  salary numeric,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_employees_employee_id ON employees(employee_id);
CREATE INDEX IF NOT EXISTS idx_employees_email ON employees(email);
CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department);
CREATE INDEX IF NOT EXISTS idx_employees_status ON employees(status);

-- Enable RLS
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;

-- Policies for authenticated users
CREATE POLICY "Authenticated users can read all employees"
  ON employees FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert employees"
  ON employees FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update employees"
  ON employees FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete employees"
  ON employees FOR DELETE
  TO authenticated
  USING (true);

-- Create a function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_employees_updated_at
  BEFORE UPDATE ON employees
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();