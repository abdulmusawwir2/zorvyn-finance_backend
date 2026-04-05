import mongoose, { Document, Schema } from "mongoose";
import bcrypt from "bcryptjs";

// 🔥 Define TypeScript interface
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: "viewer" | "analyst" | "admin";
    isActive: boolean;
    comparePassword(password: string): Promise<boolean>;
}

// 🔥 Schema
const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ["viewer", "analyst", "admin"],
            default: "viewer",
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);


// 🔐 Hash password before save
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// 🔐 Compare password method
userSchema.methods.comparePassword = async function (password: string) {
    return await bcrypt.compare(password, this.password);
};

const User = mongoose.model<IUser>("User", userSchema);

export default User;