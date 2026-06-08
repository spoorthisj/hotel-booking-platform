const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./config/db");

const app = express();
const PORT = process.env.PORT || 4000;

// middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});
// health check route
app.get("/api/health", (req, res) => {
    res.send("API is running");
});

// import routes
const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api", bookingRoutes);

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
