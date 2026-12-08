
import express from "express";

import {
  getAwards,
  createAward,
  updateAward
} from "../controllers/awardController.js";

import {
  protect,
  adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: Get active awards
router.get("/", getAwards);

// Admin: Create award
router.post("/", protect, adminOnly, createAward);

// Admin: Update award
router.patch("/:id", protect, adminOnly, updateAward);

export default router;
