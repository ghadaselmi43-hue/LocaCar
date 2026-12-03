import express from "express";

import {
    register,
    login
} from "../controller/auth.controller.js";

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

export default router;