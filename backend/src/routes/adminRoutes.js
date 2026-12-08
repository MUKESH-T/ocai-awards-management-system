
import express from "express";

import {
  getDashboardStats,
  getAllNominations,
  updateNominationStatus,
  getAllUsers
} from "../controllers/adminController.js";

import {
  createAward,
  updateAward
} from "../controllers/awardController.js";

import {
  protect,
  adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes require admin authentication
router.use(protect, adminOnly);

// Dashboard statistics
router.get("/dashboard", getDashboardStats);

// Nomination management
router.get("/nominations", getAllNominations);

router.patch(
  "/nominations/:id/status",
  updateNominationStatus
);

// User management
router.get("/users", getAllUsers);

// Award management
router.post("/awards", createAward);

router.patch("/awards/:id", updateAward);

export default router;
