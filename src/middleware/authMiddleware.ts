import { Request, Response, NextFunction } from "express";
import authService from "../services/authService.js";
import { JwtPayload } from "../types/index.js";

const PUBLIC_PATHS = ["/login", "/auth/redirect", "/health"];

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    if (PUBLIC_PATHS.some(path => req.path.startsWith(path))) {
        next();
        return;
    }

    let token: string | undefined;

    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.substring(7);
    } else if (req.cookies?.token) {
        token = req.cookies.token;
    }

    if (!token) {
        res.redirect("/login");
        return;
    }

    try {
        const payload = authService.verifyToken(token);
        req.headers['X-Tenant-Id'] = payload.tenantId;
        req.headers['Idempotency-Key'] = req.headers['idempotency-key'];
        req.user = payload;

        next();
    } catch (error) {
        res.redirect("/login");
    }
};

