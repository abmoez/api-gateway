import { Router } from "express";
import testController from "../controllers/testController.js";

const router = Router();

// Test protected endpoint
router.get("/api/test", (req, res) => testController.testAccess(req, res));

// Test Microsoft Graph API
router.get("/api/test/graph", (req, res) => testController.testGraphApi(req, res));

export default router;

