/**
 * Authentication service interface
 * 
 * Defines the contract for authentication operations
 */

import { User } from "@prisma/client";
import { AuthResult, JwtPayload } from "../types/index.js";

/**
 * Interface for authentication service implementations
 */
export interface IAuthService {
    /**
     * Generates the OAuth login URL
     */
    getLoginUrl(): Promise<string>;

    /**
     * Handles the OAuth callback and creates/updates user
     * @param code - Authorization code from OAuth provider
     */
    handleOAuthCallback(code: string): Promise<AuthResult>;

    /**
     * Generates a JWT token for the user
     * @param user - User entity from database
     */
    generateToken(user: User): string;

    /**
     * Verifies and decodes a JWT token
     * @param token - JWT token string
     */
    verifyToken(token: string): JwtPayload;

    /**
     * Retrieves a user by their internal ID
     * @param userId - Internal user ID (UUID)
     */
    getUserById(userId: string): Promise<User | null>;

    /**
     * Retrieves a user by their Microsoft subject ID (OID)
     * @param sub - Microsoft OID
     */
    getUserBySub(sub: string): Promise<User | null>;
}
