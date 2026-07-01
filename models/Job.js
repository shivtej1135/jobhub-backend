

async function createJobTable(pool) {
    try {
        await pool.query(`
           CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    company_name VARCHAR(100) NOT NULL,
    location VARCHAR(100) NOT NULL,
    salary INT NOT NULL,
    job_type VARCHAR(100) NOT NULL,
    posted_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (posted_by) REFERENCES user_data(id)

            );
        `);

         console.log("Jobs table created successfully.");
    } catch (err) {
        console.error("Error creating Jobs table:", err);
    }
}

module.exports = createJobTable;