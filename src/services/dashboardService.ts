import Record from "../models/Record";
import mongoose from "mongoose";

// 🔹 Dashboard Summary
export const getDashboardSummary = async (userId: string) => {
    const userObjectId = new mongoose.Types.ObjectId(userId);

    // 🔥 Aggregate totals
    const summary = await Record.aggregate([
        {
            $match: { createdBy: userObjectId },
        },
        {
            $group: {
                _id: "$type",
                total: { $sum: "$amount" },
            },
        },
    ]);

    let income = 0;
    let expense = 0;

    summary.forEach((item) => {
        if (item._id === "income") income = item.total;
        if (item._id === "expense") expense = item.total;
    });

    return {
        totalIncome: income,
        totalExpense: expense,
        netBalance: income - expense,
    };
};


// 🔹 Category-wise breakdown
export const getCategoryBreakdown = async (userId: string) => {
    return await Record.aggregate([
        {
            $match: { createdBy: new mongoose.Types.ObjectId(userId) },
        },
        {
            $group: {
                _id: "$category",
                total: { $sum: "$amount" },
            },
        },
    ]);
};


// 🔹 Recent transactions
export const getRecentTransactions = async (userId: string) => {
    return await Record.find({ createdBy: userId })
        .sort({ date: -1 })
        .limit(5);
};