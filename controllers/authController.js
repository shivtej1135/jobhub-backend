const pool = require("../config/database");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Check if user already exists
        const existingUser = await pool.query(
            "SELECT * FROM user_data WHERE email = $1",
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        await pool.query(
            `INSERT INTO user_data (name, email, password, role)
             VALUES ($1, $2, $3, $4)`,
            [name, email, hashedPassword, role]
        );

        return res.status(201).json({
            message: "User registered successfully"
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;
        const oldUser = await pool.query(
            `SELECT * FROM user_data WHERE email = $1`,
            [email]
        );

        if (oldUser.rows.length === 0) {
            return res.status(404).json({
                message: "Invalid credentials"
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            oldUser.rows[0].password
        );
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        try{
            const token = jwt.sign(
                {
                    id: oldUser.rows[0].id,
                    email: oldUser.rows[0].email,
                    role: oldUser.rows[0].role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "1h"
                }
            );
            return res.status(200).json({
                message: "Login Successful",
                token
            });
        }catch (err) {
            console.error(err);
            return res.status(500).json({
                message: "Internal Server Error"
            });
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

module.exports = { registerUser, loginUser };