
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/User.js";

// Load backend/.env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../../.env")
});

const createAdmin = async () => {
  try {
    await connectDB();

    // Check whether default admin already exists
    const existingAdmin = await User.findOne({
      username: "admin"
    });

    if (existingAdmin) {
      console.log("Default admin already exists.");
      return;
    }

    // Create default admin
    await User.create({
      name: "admin",
      username: "admin",
      email: "admin@gmail.com",
      password: "admin123",
      role: "admin"
    });

    console.log("Default admin created successfully!");
    console.log("Username: admin");
    console.log("Password: admin123");
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

createAdmin();
