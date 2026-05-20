require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const menuRoutes = require("./routes/menu");
const orderRoutes = require("./routes/orders");
const errorHandler = require("./middleware/errorHandler");
const cartRoutes = require("./routes/cart");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({origin: process.env.CLIENT_ORIGIN || "http://localhost:3000"}));
app.use(express.json());

app.use((req, _res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use("/api/menu" , menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);

app.get("/api/health", (_req, res) => 
    res.json({ok: true, db: mongoose.connection.readyState === 1 ? "connected" : "disconnected"})
);

app.use(errorHandler);

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => console.log(`API running -> http://localhost:${PORT}`));
    })
    .catch((err) => {
        console.error("MongoB connection error: ", err.message);
        process.exit(1);
    });