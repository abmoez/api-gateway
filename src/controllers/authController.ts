import { Request, Response } from "express";
import authService from "../services/authService.js";
import { IAuthController } from "../interfaces/index.js";
import { ApiErrorResponse, UserProfileResponse } from "../types/index.js";

class AuthController implements IAuthController {
    async showLogin(req: Request, res: Response): Promise<void> {
        try {
            const loginUrl = await authService.getLoginUrl();
            res.send(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Login</title>
                    <style>
                        body {
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            min-height: 100vh;
                            margin: 0;
                            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
                        }
                        .login-container {
                            background: white;
                            padding: 3rem;
                            border-radius: 12px;
                            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
                            text-align: center;
                        }
                        h1 {
                            color: #333;
                            margin-bottom: 2rem;
                        }
                        .login-btn {
                            display: inline-flex;
                            align-items: center;
                            gap: 12px;
                            background: #0078d4;
                            color: white;
                            padding: 14px 28px;
                            text-decoration: none;
                            border-radius: 6px;
                            font-size: 16px;
                            font-weight: 500;
                            transition: background 0.3s;
                        }
                        .login-btn:hover {
                            background: #106ebe;
                        }
                        .ms-logo {
                            width: 20px;
                            height: 20px;
                        }
                    </style>
                </head>
                <body>
                    <div class="login-container">
                        <h1>Welcome</h1>
                        <a href="${loginUrl}" class="login-btn">
                            <svg class="ms-logo" viewBox="0 0 21 21" fill="none">
                                <rect width="10" height="10" fill="#f25022"/>
                                <rect x="11" width="10" height="10" fill="#7fba00"/>
                                <rect y="11" width="10" height="10" fill="#00a4ef"/>
                                <rect x="11" y="11" width="10" height="10" fill="#ffb900"/>
                            </svg>
                            Sign in with Microsoft
                        </a>
                    </div>
                </body>
                </html>
            `);
        } catch (error) {
            console.error("Login error:", error);
            const errorResponse: ApiErrorResponse = {
                success: false,
                error: "Failed to generate login URL",
                statusCode: 500
            };
            res.status(500).json(errorResponse);
        }
    }

    async handleCallback(req: Request, res: Response): Promise<void> {
        try {
            const code = req.query.code as string;

            if (!code) {
                const errorResponse: ApiErrorResponse = {
                    success: false,
                    error: "Authorization code is required",
                    statusCode: 400
                };
                res.status(400).json(errorResponse);
                return;
            }

            const { user, token } = await authService.handleOAuthCallback(code);

            // Set JWT as HTTP-only cookie
            res.cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 24 * 60 * 60 * 1000 // 24 hours
            });

            console.log("User logged in:", {
                id: user.id,
                email: user.email,
                displayName: user.displayName,
                tenantId: user.tenantId
            });

            // Redirect to home/dashboard
            res.redirect("/");
        } catch (error: any) {
            console.error("OAuth callback error:", error);
            const errorResponse: ApiErrorResponse = {
                success: false,
                error: "Authentication failed",
                message: error.message,
                statusCode: 500
            };
            res.status(500).json(errorResponse);
        }
    }

    async logout(req: Request, res: Response): Promise<void> {
        res.clearCookie("token");
        res.redirect("/login");
    }

    async getProfile(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                const errorResponse: ApiErrorResponse = {
                    success: false,
                    error: "Not authenticated",
                    statusCode: 401
                };
                res.status(401).json(errorResponse);
                return;
            }

            const user = await authService.getUserById(req.user.userId);

            if (!user) {
                const errorResponse: ApiErrorResponse = {
                    success: false,
                    error: "User not found",
                    statusCode: 404
                };
                res.status(404).json(errorResponse);
                return;
            }

            const profileResponse: UserProfileResponse = {
                id: user.id,
                email: user.email,
                displayName: user.displayName,
                roles: user.roles,
                tenantId: user.tenantId,
                createdAt: user.createdAt,
                lastLoginAt: user.lastLoginAt
            };

            res.json(profileResponse);
        } catch (error: any) {
            console.error("Get profile error:", error);
            const errorResponse: ApiErrorResponse = {
                success: false,
                error: "Failed to get profile",
                statusCode: 500
            };
            res.status(500).json(errorResponse);
        }
    }
}

export default new AuthController();

