import express from "express";
import {
    summary,
    category,
    recent,
} from "../controllers/dashboardController";
import { protect } from "../middleware/authMiddleware";
import { authorize } from "../middleware/roleMiddleware";

const router = express.Router();

// 🔥 Analyst + Admin only
router.get("/summary", protect, authorize("admin", "analyst"), summary);
router.get("/category", protect, authorize("admin", "analyst"), category);
router.get("/recent", protect, authorize("admin", "analyst"), recent);

export default router;