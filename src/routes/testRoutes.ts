import express from "express";
import { protect } from "../middleware/authMiddleware";
import { authorize } from "../middleware/roleMiddleware";

const router = express.Router();

// 🔓 Public
router.get("/public", (req, res) => {
    res.send("Public route");
});

// 🔐 Only logged in users
router.get("/protected", protect, (req, res) => {
    res.send("Protected route");
});

// 🔥 Only admin
router.get(
    "/admin",
    protect,
    authorize("admin"),
    (req, res) => {
        res.send("Admin route");
    }
);

export default router;