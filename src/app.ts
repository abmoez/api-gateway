import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { authMiddleware } from "./middleware/authMiddleware.js";
import routes from "./routes/index.js";
import testController from "./controllers/testController.js";
import { HealthCheckResponse, ApiErrorResponse } from "./types/index.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Auth middleware 
app.use(authMiddleware);

// Routes
app.use(routes);

// Home route
app.get("/", (req, res) => testController.dashboard(req, res));

// Health check
app.get("/health", (req, res) => {
    const healthResponse: HealthCheckResponse = {
        status: "ok",
        timestamp: new Date().toISOString()
    };
    res.json(healthResponse);
});

// 404 handler
app.use((req, res) => {
    const errorResponse: ApiErrorResponse = {
        success: false,
        error: "Not found",
        statusCode: 404
    };
    res.status(404).json(errorResponse);
});

export default app;

