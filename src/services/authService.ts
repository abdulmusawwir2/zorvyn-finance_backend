import User, { IUser } from "../models/User";
import jwt from "jsonwebtoken";

// 🔹 Register user
export const registerUser = async (data: Partial<IUser>) => {
    const existingUser = await User.findOne({ email: data.email });

    if (existingUser) {
        throw new Error("User already exists");
    }

    const user = await User.create(data);

    return user;
};

// 🔹 Login user
export const loginUser = async (email: string, password: string) => {
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Invalid credentials");
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
        throw new Error("Invalid credentials");
    }

    // 🔐 Generate JWT
    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET as string,
        { expiresIn: "1d" }
    );

    return { user, token };
};