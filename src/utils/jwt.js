import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config({ path: new URL("../../src/.env", import.meta.url) });

export function generateToken(user) {

    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d"
        }
    );
}