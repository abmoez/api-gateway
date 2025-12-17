import { Request, Response } from "express";
import authService from "../services/authService.js";
import graphService from "../services/graphService.js";
import { ITestController } from "../interfaces/index.js";
import { ApiErrorResponse, ApiSuccessResponse, TestAccessResponse, GraphApiResponse, UserTestInfo } from "../types/index.js";

class TestController implements ITestController {
    async testAccess(req: Request, res: Response): Promise<void> {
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

            const userTestInfo: UserTestInfo = {
                id: user.id,
                email: user.email,
                displayName: user.displayName,
                tenantId: user.tenantId,
                sub: user.sub,
                roles: user.roles
            };

            const response: TestAccessResponse = {
                success: true,
                message: "You have successfully accessed the protected endpoint!",
                user: userTestInfo,
                timestamp: new Date().toISOString()
            };

            res.json(response);
        } catch (error: any) {
            console.error("Test access error:", error);
            const errorResponse: ApiErrorResponse = {
                success: false,
                error: "Internal server error",
                statusCode: 500
            };
            res.status(500).json(errorResponse);
        }
    }

    async testGraphApi(req: Request, res: Response): Promise<void> {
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

            if (!user || !user.accessToken) {
                const errorResponse: ApiErrorResponse = {
                    success: false,
                    error: "No Microsoft access token available",
                    statusCode: 401
                };
                res.status(401).json(errorResponse);
                return;
            }

            console.log("Fetching data from Microsoft Graph API...");

            const [profile, messages, files] = await Promise.all([
                graphService.getProfile(user.accessToken),
                graphService.getMessages(user.accessToken, 5),
                graphService.getDriveFiles(user.accessToken)
            ]);

            const graphData: GraphApiResponse = {
                profile,
                messages,
                files
            };

            const response: ApiSuccessResponse<GraphApiResponse> = {
                success: true,
                data: graphData
            };

            res.json(response);
        } catch (error: any) {
            console.error("Graph API error:", error);
            const errorResponse: ApiErrorResponse = {
                success: false,
                error: "Failed to fetch from Microsoft Graph API",
                message: error.message,
                statusCode: 500
            };
            res.status(500).json(errorResponse);
        }
    }

    async dashboard(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: "Not authenticated" });
                return;
            }

            const user = await authService.getUserById(req.user.userId);

            if (!user) {
                res.status(404).json({ error: "User not found" });
                return;
            }

            res.send(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Dashboard</title>
                    <style>
                        body {
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                            margin: 0;
                            padding: 20px;
                            background: #f5f5f5;
                        }
                        .container {
                            max-width: 800px;
                            margin: 0 auto;
                        }
                        .card {
                            background: white;
                            border-radius: 8px;
                            padding: 24px;
                            margin-bottom: 20px;
                            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                        }
                        h1 {
                            color: #333;
                            margin-top: 0;
                        }
                        .user-info {
                            display: grid;
                            grid-template-columns: auto 1fr;
                            gap: 8px 16px;
                        }
                        .label {
                            font-weight: 600;
                            color: #666;
                        }
                        .value {
                            color: #333;
                            word-break: break-all;
                        }
                        .actions {
                            display: flex;
                            gap: 12px;
                            flex-wrap: wrap;
                        }
                        .btn {
                            padding: 10px 20px;
                            border: none;
                            border-radius: 6px;
                            cursor: pointer;
                            font-size: 14px;
                            text-decoration: none;
                            display: inline-block;
                        }
                        .btn-primary {
                            background: #0078d4;
                            color: white;
                        }
                        .btn-primary:hover {
                            background: #106ebe;
                        }
                        .btn-danger {
                            background: #d32f2f;
                            color: white;
                        }
                        .btn-danger:hover {
                            background: #b71c1c;
                        }
                        pre {
                            background: #f8f8f8;
                            padding: 16px;
                            border-radius: 6px;
                            overflow-x: auto;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="card">
                            <h1>Welcome, ${user.displayName || user.email}!</h1>
                            <p>You are successfully authenticated.</p>
                        </div>
                        
                        <div class="card">
                            <h2>User Information</h2>
                            <div class="user-info">
                                <span class="label">Email:</span>
                                <span class="value">${user.email}</span>
                                
                                <span class="label">Display Name:</span>
                                <span class="value">${user.displayName || 'N/A'}</span>
                                
                                <span class="label">User ID:</span>
                                <span class="value">${user.id}</span>
                                
                                <span class="label">Subject (OID):</span>
                                <span class="value">${user.sub}</span>
                                
                                <span class="label">Tenant ID:</span>
                                <span class="value">${user.tenantId}</span>

                                <span class="label">User Roles:</span>
                                <span class="value">${user.roles.join(', ')}</span>
                                
                                <span class="label">Last Login:</span>
                                <span class="value">${user.lastLoginAt?.toISOString() || 'N/A'}</span>
                            </div>
                        </div>
                        
                        <div class="card">
                            <h2>Test Endpoints</h2>
                            <div class="actions">
                                <a href="/api/test" class="btn btn-primary">Test Protected API</a>
                                <a href="/api/test/graph" class="btn btn-primary">Test Graph API</a>
                                <a href="/api/profile" class="btn btn-primary">Get Profile JSON</a>
                                <a href="/logout" class="btn btn-danger">Logout</a>
                            </div>
                        </div>
                    </div>
                </body>
                </html>
            `);
        } catch (error: any) {
            console.error("Dashboard error:", error);
            const errorResponse: ApiErrorResponse = {
                success: false,
                error: "Failed to load dashboard",
                statusCode: 500
            };
            res.status(500).json(errorResponse);
        }
    }
}

export default new TestController();

