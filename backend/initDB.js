const mysql = require('mysql2/promise');

async function initDB() {
    const connection = await mysql.createConnection({
        host: '127.0.0.1',
        user: 'root',
        password: '',
    });

    console.log('Connected to MySQL server');

    await connection.query('CREATE DATABASE IF NOT EXISTS epms');
    console.log('Database "epms" ensured');

    await connection.query('USE epms');

    await connection.query(`
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(50) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `);
    console.log('Table "users" ensured');

    await connection.query(`
        CREATE TABLE IF NOT EXISTS department (
            DepartmentCode VARCHAR(50) PRIMARY KEY,
            DepartmentName VARCHAR(100) NOT NULL
        )
    `);
    console.log('Table "department" ensured');

    await connection.query(`
        CREATE TABLE IF NOT EXISTS employee (
            EmployeeNumber VARCHAR(50) PRIMARY KEY,
            FirstName VARCHAR(50) NOT NULL,
            LastName VARCHAR(50) NOT NULL,
            Position VARCHAR(50),
            Address TEXT,
            Telephone VARCHAR(20),
            Gender VARCHAR(10),
            HiredDate DATE,
            DepartmentCode VARCHAR(50),
            FOREIGN KEY (DepartmentCode) REFERENCES department(DepartmentCode)
        )
    `);
    console.log('Table "employee" ensured');

    await connection.query(`
        CREATE TABLE IF NOT EXISTS salary (
            SalaryID INT AUTO_INCREMENT PRIMARY KEY,
            EmployeeNumber VARCHAR(50),
            GrossSalary DECIMAL(10, 2),
            TotalDeduction DECIMAL(10, 2),
            NetSalary DECIMAL(10, 2),
            Month VARCHAR(20),
            FOREIGN KEY (EmployeeNumber) REFERENCES employee(EmployeeNumber)
        )
    `);
    console.log('Table "salary" ensured');

    // Check if admin user exists
    const [rows] = await connection.query('SELECT * FROM users WHERE username = "admin"');
    if (rows.length === 0) {
        const bcrypt = require('bcrypt');
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await connection.query('INSERT INTO users (username, password) VALUES (?, ?)', ['admin', hashedPassword]);
        console.log('Admin user created (admin/admin123)');
    }

    await connection.end();
    console.log('Database initialization complete');
}

initDB().catch(err => {
    console.error('Database initialization failed:', err);
});