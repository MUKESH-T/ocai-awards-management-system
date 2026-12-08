
import express from "express";

import {
  createNomination,
  getMyNominations
} from "../controllers/nominationController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit a nomination (Logged-in user)
router.post("/", protect, createNomination);

// Get logged-in user's nominations
router.get("/me", protect, getMyNominations);

export default router;
