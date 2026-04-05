import express from "express";
import {
    create,
    getAll,
    update,
    remove,
} from "../controllers/recordController";
import { protect } from "../middleware/authMiddleware";
import { authorize } from "../middleware/roleMiddleware";

const router = express.Router();

// 🔥 Only admin can create/update/delete
router.post("/", protect, authorize("admin"), create);
router.put("/:id", protect, authorize("admin"), update);
router.delete("/:id", protect, authorize("admin"), remove);

// 🔹 Analyst + Admin can view
router.get("/", protect, authorize("admin", "analyst"), getAll);

export default router;