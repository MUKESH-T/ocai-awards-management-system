
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./src/config/db.js";

// Route imports
import authRoutes from "./src/routes/authRoutes.js";
import awardRoutes from "./src/routes/awardRoutes.js";
import nominationRoutes from "./src/routes/nominationRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";

// Error middleware
import {
  notFound,
  errorHandler
} from "./src/middleware/errorMiddleware.js";

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, ".env")
});

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "OCAI Awards API is running"
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/awards", awardRoutes);
app.use("/api/nominations", nominationRoutes);
app.use("/api/admin", adminRoutes);

// Error handling (must be after all routes)
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("--------------------------------");
      console.log("OCAI Awards Backend Started");
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`Port: ${PORT}`);
      console.log("--------------------------------");
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
