import { Router } from "express";
import authController from "../controllers/authController.js";

const router = Router();

// Login page
router.get("/login", (req, res) => authController.showLogin(req, res));

// OAuth callback
router.get("/auth/redirect", (req, res) => authController.handleCallback(req, res));

// Logout
router.get("/logout", (req, res) => authController.logout(req, res));

// Get user profile (protected)
router.get("/api/profile", (req, res) => authController.getProfile(req, res));

export default router;

