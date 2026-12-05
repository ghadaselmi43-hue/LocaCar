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

router.post(
    "/register",
    validate(registerSchema, "body"),
    register
);

router.post(
    "/login",
    validate(loginSchema, "body"),
    login
);
router.get("/me", verifyToken, getMe);

router.post("/refresh", refresh);

router.post("/logout", logout);

router.post("/logout-all", authenticateToken, logoutAll);

export default router;