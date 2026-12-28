const pool = require("./db");

async function testConnection() {
    try {
        const result = await pool.query("SELECT * FROM users");
        console.log("Database connection successful!");
        console.log(result.rows);
    } catch (error) {
        console.error("Database connection failed:", error.message);
    } finally {
        await pool.end();
    }
}

testConnection();
