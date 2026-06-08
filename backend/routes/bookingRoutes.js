
const express = require("express");
const router = express.Router();
const db = require("../config/db");
const nodemailer = require("nodemailer");

// EMAIL TRANSPORTER
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// TEST ROUTE
router.get("/test", (req, res) => {
    console.log("TEST ROUTE WORKING");
    res.send("Backend working ✅");
});

// POST booking
router.post("/book", async (req, res) => {

    console.log("BOOK ROUTE HIT");

    try {

        console.log("Request body:", req.body);

        const { name, email, phone, date, time, guests } = req.body;

        const sql = `
            INSERT INTO bookings (name, email, phone, date, time, guests)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(sql, [name, email, phone, date, time, guests], async (err, result) => {

            if (err) {
                console.log("DB ERROR:", err);
                return res.status(500).send("Database error ❌");
            }

            console.log("Booking inserted:", result);

            // EMAIL CONTENT
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: "Restaurant Booking Confirmation",

                html: `
                    <h2>Booking Confirmed ✅</h2>

                    <p>Hello <b>${name}</b>,</p>

                    <p>Your booking is confirmed.</p>

                    <ul>
                        <li>Date: ${date}</li>
                        <li>Time: ${time}</li>
                        <li>Guests: ${guests}</li>
                    </ul>
                `
            };

            try {

                const info = await transporter.sendMail(mailOptions);

                console.log("EMAIL SENT:", info.response);

                res.send("Booking + Email Success ✅");

            } catch (emailErr) {

                console.log("EMAIL ERROR:", emailErr);

                res.send("Booking saved but email failed ❌");
            }
        });

    } catch (err) {

        console.log("MAIN ERROR:", err);

        res.status(500).send("Server error ❌");
    }
});

module.exports = router;
