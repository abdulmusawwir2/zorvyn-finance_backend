import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/authService";

// 🔹 Register
export const register = async (req: Request, res: Response) => {
    try {
        const user = await registerUser(req.body);
        user.password = undefined as any;

        res.status(201).json({
            success: true,
            data: user,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// 🔹 Login
export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const data = await loginUser(email, password);

        res.status(200).json({
            success: true,
            ...data,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};