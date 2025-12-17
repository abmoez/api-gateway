import jwt from "jsonwebtoken";
import { User } from "@prisma/client";
import { acquireTokenByCode, getAuthUrl } from "../config/msal.js";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/jwt.js";
import userRepository from "../repositories/userRepository.js";
import { JwtPayload, AuthResult } from "../types/index.js";
import { IAuthService } from "../interfaces/index.js";
import { DEFAULT_USER_ROLES } from "../constants/index.js";


class AuthService implements IAuthService {
    async getLoginUrl(): Promise<string> {
        return await getAuthUrl();
    }

    async handleOAuthCallback(code: string): Promise<AuthResult> {
        const tokenResponse = await acquireTokenByCode(code);

        const sub = tokenResponse.account?.idTokenClaims?.oid as string;
        const tenantId = tokenResponse.tenantId;
        const email = tokenResponse.account?.username!;
        const displayName = tokenResponse.account?.name || undefined;

        // Upsert user in database
        const user = await userRepository.upsertBySubject(sub, {
            sub,
            tenantId,
            email,
            displayName,
            accessToken: tokenResponse.accessToken,
            tokenExpiry: tokenResponse.expiresOn || undefined,
            roles: [...DEFAULT_USER_ROLES]
        });

        // Generate JWT token

        const token = this.generateToken(user);

        return { user, token };
    }

    generateToken(user: User): string {
        const payload: JwtPayload = {
            userId: user.id,
            sub: user.sub,
            tenantId: user.tenantId,
            email: user.email,
            roles: user.roles
        };

        return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'] });
    }

    verifyToken(token: string): JwtPayload {
        return jwt.verify(token, JWT_SECRET) as JwtPayload;
    }

    async getUserById(userId: string): Promise<User | null> {
        return userRepository.findById(userId);
    }

    async getUserBySub(sub: string): Promise<User | null> {
        return userRepository.findBySub(sub);
    }
}

export default new AuthService();
