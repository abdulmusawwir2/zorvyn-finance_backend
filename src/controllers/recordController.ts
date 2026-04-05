import { Request, Response } from "express";
import {
    createRecord,
    getRecords,
    updateRecord,
    deleteRecord,
} from "../services/recordService";
import { AuthRequest } from "../middleware/authMiddleware";

// 🔹 Create
export const create = async (req: AuthRequest, res: Response) => {
    try {
        const { amount, type, category } = req.body;

        // 🔥 Validation
        if (!amount || !type || !category) {
            return res.status(400).json({
                success: false,
                message: "Amount, type and category are required",
            });
        }

        if (!["income", "expense"].includes(type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid type",
            });
        }

        const record = await createRecord(req.body, req.user!.id);

        res.status(201).json({
            success: true,
            data: record,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// 🔹 Get
export const getAll = async (req: AuthRequest, res: Response) => {
    try {
        const records = await getRecords(req.query, req.user!.id);

        res.status(200).json({
            success: true,
            data: records,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// 🔹 Update
export const update = async (req: AuthRequest, res: Response) => {
    try {
        const record = await updateRecord(
            req.params.id as string,
            req.body,
            req.user!.id
        );

        res.status(200).json({
            success: true,
            data: record,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// 🔹 Delete
export const remove = async (req: AuthRequest, res: Response) => {
    try {
        await deleteRecord(req.params.id as string, req.user!.id);

        res.status(200).json({
            success: true,
            message: "Record deleted",
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
