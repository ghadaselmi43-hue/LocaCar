import express from "express";

import {
    register,
    login,
    getMe,
    refresh,
    logout,
    logoutAll
} from "../controller/auth.controller.js";

import {
    authenticateToken,
    verifyToken
} from "../middleware/auth.middleware.js";

import { validate } from "../middleware/validate.js";

import {
    registerSchema,
    loginSchema
} from "../validators/auth.validator.js";

const router = express.Router();

// Test
router.get("/test", (req, res) => {
    res.json({
        success: true,
        message: "AUTH ROUTES OK"
    });
});

// Register
router.post(
    "/register",
    (req, res, next) => {
        console.log("REGISTER ROUTE OK");
        console.log("BODY :", req.body);
        next();
    },
    validate(registerSchema, "body"),
    register
);

// Login
router.post(
    "/login",
    validate(loginSchema, "body"),
    login
);

// Profil
router.get("/me", verifyToken, getMe);

// Refresh
router.post("/refresh", refresh);

// Logout
router.post("/logout", logout);

// Logout All
router.post("/logout-all", authenticateToken, logoutAll);

export default router;