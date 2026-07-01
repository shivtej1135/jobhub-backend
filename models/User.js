const pool = require("../config/database");

async function createTable(pool) {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_data  (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(20) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        console.log("User table created successfully.");
    } catch (err) {
        console.error("Error creating user table:", err);
    }
}

module.exports = createTable;
