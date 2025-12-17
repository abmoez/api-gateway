/**
 * Controller interfaces
 * 
 * Defines the contracts for controller implementations
 */

import { Request, Response } from "express";

/**
 * Interface for authentication controller
 */
export interface IAuthController {
    /**
     * Displays the login page
     */
    showLogin(req: Request, res: Response): Promise<void>;

    /**
     * Handles OAuth callback
     */
    handleCallback(req: Request, res: Response): Promise<void>;

    /**
     * Logs out the user
     */
    logout(req: Request, res: Response): Promise<void>;

    /**
     * Returns the authenticated user's profile
     */
    getProfile(req: Request, res: Response): Promise<void>;
}

/**
 * Interface for test controller
 */
export interface ITestController {
    /**
     * Tests access to protected endpoint
     */
    testAccess(req: Request, res: Response): Promise<void>;

    /**
     * Tests Microsoft Graph API access
     */
    testGraphApi(req: Request, res: Response): Promise<void>;

    /**
     * Displays the dashboard
     */
    dashboard(req: Request, res: Response): Promise<void>;
}
