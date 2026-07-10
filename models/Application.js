async function createApplication(pool) {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS applications (
                id SERIAL PRIMARY KEY,
                user_id INT NOT NULL,
                job_id INT NOT NULL,
                status TEXT DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES user_data(id),
                FOREIGN KEY (job_id) REFERENCES jobs(id)
            );
        `);

        await pool.query(`
            ALTER TABLE applications
            ADD COLUMN IF NOT EXISTS resume_url TEXT;
        `);

        console.log("Applications table ready.");

    } catch (err) {
        console.error("Error creating Applications table:", err);
    }
}

module.exports = createApplication;