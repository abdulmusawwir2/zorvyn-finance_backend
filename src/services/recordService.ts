import Record from "../models/Record";
import mongoose from "mongoose";

// 🔹 Create Record
export const createRecord = async (data: any, userId: string) => {
    return await Record.create({
        ...data,
        createdBy: new mongoose.Types.ObjectId(userId),
    });
};

// 🔹 Get Records with Filters
export const getRecords = async (query: any, userId: string) => {
    const filter: any = { createdBy: userId };

    if (query.type) filter.type = query.type;
    if (query.category) filter.category = query.category;

    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 5;

    const skip = (page - 1) * limit;

    const records = await Record.find(filter)
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit);

    return records;
};

// 🔹 Update Record
export const updateRecord = async (id: string, data: any, userId: string) => {
    return await Record.findOneAndUpdate(
        { _id: id, createdBy: userId },
        data,
        { new: true }
    );
};

// 🔹 Delete Record
export const deleteRecord = async (id: string, userId: string) => {
    return await Record.findOneAndDelete({
        _id: id,
        createdBy: userId,
    });
};