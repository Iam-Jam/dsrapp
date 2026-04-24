-- ChatGPT note: This file belongs to the database schema area.
-- It creates the main tables for users, DSR entries, readings, transactions, and audit logs.

CREATE TABLE IF NOT EXISTS stations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    deadstock_liters DECIMAL(12,2) NOT NULL DEFAULT 1000.00,
    low_inventory_alert_liters DECIMAL(12,2) NOT NULL DEFAULT 2500.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS staff (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    role_name VARCHAR(50) NOT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(180) NOT NULL UNIQUE,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS dsr_entries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    station_id INT NOT NULL,
    business_date DATE NOT NULL,
    shift_code VARCHAR(50) NOT NULL,
    custom_shift_name VARCHAR(100) NULL,
    custom_shift_start TIME NULL,
    custom_shift_end TIME NULL,
    dsr_number VARCHAR(80) NOT NULL,
    cashier_staff_id INT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'draft',
    locked_for_cashier TINYINT(1) NOT NULL DEFAULT 0,
    previous_dsr_id BIGINT NULL,
    submitted_at DATETIME NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at DATETIME NULL,
    FOREIGN KEY (station_id) REFERENCES stations(id),
    FOREIGN KEY (cashier_staff_id) REFERENCES staff(id)
);

CREATE TABLE IF NOT EXISTS dsr_attendants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dsr_entry_id BIGINT NOT NULL,
    staff_id INT NOT NULL,
    sort_order INT NOT NULL DEFAULT 1,
    FOREIGN KEY (dsr_entry_id) REFERENCES dsr_entries(id),
    FOREIGN KEY (staff_id) REFERENCES staff(id)
);

CREATE TABLE IF NOT EXISTS dsr_fuel_prices (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dsr_entry_id BIGINT NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    unit_price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    FOREIGN KEY (dsr_entry_id) REFERENCES dsr_entries(id)
);

CREATE TABLE IF NOT EXISTS dsr_pump_readings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dsr_entry_id BIGINT NOT NULL,
    pump_number INT NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    totalizer_beginning DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    totalizer_ending DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    calibration DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    totalizer_liters_sold DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    mechanical_beginning DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    mechanical_ending DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    mechanical_liters_sold DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dsr_entry_id) REFERENCES dsr_entries(id)
);

CREATE TABLE IF NOT EXISTS dsr_tank_soundings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dsr_entry_id BIGINT NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    opening_dipstick DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    closing_dipstick DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    deliveries_liters DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    total_dipstick DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    variance_liters DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    remarks VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dsr_entry_id) REFERENCES dsr_entries(id)
);

CREATE TABLE IF NOT EXISTS charge_sales (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dsr_entry_id BIGINT NOT NULL,
    business_date DATE NOT NULL,
    customer_id INT NOT NULL,
    charge_invoice_number VARCHAR(80) NOT NULL,
    pump_number INT NULL,
    vehicle_type VARCHAR(100) NULL,
    plate_number VARCHAR(100) NULL,
    product_name VARCHAR(100) NULL,
    unit_price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    discount_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    volume_liters DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    employee_name VARCHAR(150) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dsr_entry_id) REFERENCES dsr_entries(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

CREATE TABLE IF NOT EXISTS terminal_sales (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dsr_entry_id BIGINT NOT NULL,
    business_date DATE NOT NULL,
    invoice_number VARCHAR(80) NOT NULL,
    pump_number INT NULL,
    transaction_type VARCHAR(50) NOT NULL,
    reference_number VARCHAR(100) NULL,
    volume_liters DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dsr_entry_id) REFERENCES dsr_entries(id)
);

CREATE TABLE IF NOT EXISTS ewallet_sales (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dsr_entry_id BIGINT NOT NULL,
    business_date DATE NOT NULL,
    invoice_number VARCHAR(80) NOT NULL,
    pump_number INT NULL,
    transaction_type VARCHAR(50) NOT NULL,
    reference_number VARCHAR(100) NULL,
    volume_liters DECIMAL(14,2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dsr_entry_id) REFERENCES dsr_entries(id)
);

CREATE TABLE IF NOT EXISTS dsr_cash_summaries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dsr_entry_id BIGINT NOT NULL,
    initial_fund_received DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    total_number_of_drops INT NOT NULL DEFAULT 0,
    amount_per_drop DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    last_drop_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    cash_withdrawals DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    cash_sales DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    cash_tendered DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    short_over_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    remarks TEXT NULL,
    FOREIGN KEY (dsr_entry_id) REFERENCES dsr_entries(id)
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dsr_entry_id BIGINT NULL,
    actor_name VARCHAR(150) NOT NULL,
    actor_role VARCHAR(50) NOT NULL,
    action_name VARCHAR(100) NOT NULL,
    action_details TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dsr_entry_id) REFERENCES dsr_entries(id)
);
