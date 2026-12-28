const express = require("express");
const pool = require("./db");

const app = express();
const PORT = 3000;

app.use(express.json());

// GET: Retrieve all users
app.get("/api/users", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users");
        res.json(result.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: "Unable to retrieve users" });
    }
});

// POST: Add a new user
app.post("/api/users", async (req, res) => {
    const { name, email, department } = req.body;

    if (!name || !email || !department) {
        return res.status(400).json({
            error: "Name, email and department are required"
        });
    }

    try {
        const result = await pool.query(
            "INSERT INTO users (name, email, department) VALUES ($1, $2, $3) RETURNING *",
            [name, email, department]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error.message);

        if (error.code === "23505") {
            return res.status(409).json({ error: "Email already exists" });
        }

        res.status(500).json({ error: "Unable to add user" });
    }
});

// PUT: Update an existing user
app.put("/api/users/:id", async (req, res) => {
    const { id } = req.params;
    const { name, email, department } = req.body;

    if (!name || !email || !department) {
        return res.status(400).json({
            error: "Name, email and department are required"
        });
    }

    try {
        const result = await pool.query(
            `UPDATE users
             SET name = $1, email = $2, department = $3
             WHERE id = $4
             RETURNING *`,
            [name, email, department, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error.message);

        if (error.code === "23505") {
            return res.status(409).json({ error: "Email already exists" });
        }

        res.status(500).json({ error: "Unable to update user" });
    }
});

// DELETE: Remove a user
app.delete("/api/users/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query(
            "DELETE FROM users WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.json({
            message: "User deleted successfully",
            user: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            error: "Unable to delete user"
        });
    }
});



app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
