const { Pool } = require("pg");

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

async function connectDB() {
    const createJobTable=require("../models/Job.js");
    const createTable = require("../models/User.js");
    const createApplication=require("../models/Application.js");
    try {
        await pool.query("SELECT NOW()");
        console.log("Database connected");
        await createTable(pool);
        await createJobTable(pool);
        await createApplication(pool);
    } catch (err) {
        console.error("Database connection failed", err);
        process.exit(1);
    }
    
    };




connectDB();

module.exports = pool;