import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import {
    getDashboardSummary,
    getCategoryBreakdown,
    getRecentTransactions,
} from "../services/dashboardService";

// 🔹 Summary
export const summary = async (req: AuthRequest, res: Response) => {
    try {
        const data = await getDashboardSummary(req.user!.id);

        res.status(200).json({
            success: true,
            data,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// 🔹 Category
export const category = async (req: AuthRequest, res: Response) => {
    try {
        const data = await getCategoryBreakdown(req.user!.id);

        res.status(200).json({
            success: true,
            data,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// 🔹 Recent
export const recent = async (req: AuthRequest, res: Response) => {
    try {
        const data = await getRecentTransactions(req.user!.id);

        res.status(200).json({
            success: true,
            data,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};