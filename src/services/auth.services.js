import { createHash, randomBytes } from "node:crypto";

import prisma from "../database/prisma.js";
import * as userRepository
    from "../repositories/user.repositories.js";

import {
    hashPassword,
    verifyPassword
} from "../utils/password.js";
import {
    generateToken
} from "../utils/jwt.js";

export async function register(data) {

     const { nom, email, password, role } = data;


    const existingUser =
        await userRepository.findByEmail(data.email);

    if (existingUser) {
        const error = new Error(
            "Cette adresse email est déjà utilisée"
        );

        error.statusCode = 409;

        throw error;
    }

    const hashedPassword =
        await hashPassword(data.password);

    const user =
        await userRepository.create({
            nom: data.nom,
            email: data.email,
            password: hashedPassword,
            role: data.role
        });

    return user;
}

export async function login(email, password) {

    const user =
        await userRepository.findByEmail(email);

    if (!user) {
        const error =
            new Error("Email ou mot de passe incorrect");

        error.statusCode = 401;

        throw error;
    }

    const valid =
        await verifyPassword(
            user.password,
            password
        );

    if (!valid) {
        const error =
            new Error("Email ou mot de passe incorrect");

        error.statusCode = 401;

        throw error;
    }

    const token =
        generateToken(user);
    const refreshToken =
        await createRefreshToken(user.id);

    return {
        token,
        refreshToken,
        user: {
            id: user.id,
            nom: user.nom,
            email: user.email,
            role: user.role
        }
    };
}

export async function refresh(refreshToken) {
    const now = new Date();
    const tokenHash = hashRefreshToken(refreshToken);
    const currentToken = await prisma.refreshToken.findUnique({
        where: { token: tokenHash },
        include: { user: true }
    });

    if (
        !currentToken ||
        currentToken.revokedAt ||
        currentToken.expiresAt <= now
    ) {
        throw invalidRefreshTokenError();
    }

    const nextRefreshToken = generateRefreshToken();
    const nextTokenHash = hashRefreshToken(nextRefreshToken);
    const expiresAt = getRefreshTokenExpiry(now);

    const rotated = await prisma.$transaction(async (transaction) => {
        const revoked = await transaction.refreshToken.updateMany({
            where: {
                id: currentToken.id,
                revokedAt: null,
                expiresAt: { gt: now }
            },
            data: { revokedAt: now }
        });

        if (revoked.count !== 1) {
            throw invalidRefreshTokenError();
        }

        await transaction.refreshToken.create({
            data: {
                token: nextTokenHash,
                userId: currentToken.userId,
                expiresAt
            }
        });

        return currentToken.user;
    });

    return {
        token: generateToken(rotated),
        refreshToken: nextRefreshToken,
        user: {
            id: rotated.id,
            nom: rotated.nom,
            email: rotated.email,
            role: rotated.role
        }
    };
}

export async function logout(refreshToken) {
    await prisma.refreshToken.updateMany({
        where: {
            token: hashRefreshToken(refreshToken),
            revokedAt: null
        },
        data: { revokedAt: new Date() }
    });
}

export async function logoutAll(userId) {
    const result = await prisma.refreshToken.updateMany({
        where: {
            userId: Number(userId),
            revokedAt: null
        },
        data: { revokedAt: new Date() }
    });

    return result.count;
}

export async function getMe(userId) {

    const user = await userRepository.findById(userId);

    if (!user) {
        const error = new Error("Utilisateur introuvable");
        error.statusCode = 404;
        throw error;
    }

    return {
        id: user.id,
        nom: user.nom,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
    };
}

async function createRefreshToken(userId) {
    const token = generateRefreshToken();
    const now = new Date();

    await prisma.refreshToken.create({
        data: {
            token: hashRefreshToken(token),
            userId,
            expiresAt: getRefreshTokenExpiry(now)
        }
    });

    return token;
}

function generateRefreshToken() {
    return randomBytes(32).toString("base64url");
}

function hashRefreshToken(token) {
    return createHash("sha256").update(token).digest("hex");
}

function getRefreshTokenExpiry(from) {
    return new Date(from.getTime() + 7 * 24 * 60 * 60 * 1000);
}

function invalidRefreshTokenError() {
    const error = new Error("Refresh token invalide ou expiré");
    error.statusCode = 401;
    return error;
}