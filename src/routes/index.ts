import { Router } from "express";
import authRoutes from "./authRoutes.js";
import testRoutes from "./testRoutes.js";
import { microservicePaymentProxy } from "../proxy/microservicePaymentProxy.js";

const router = Router();

// these are hadeled here on the gateway and not in the microservices
router.use(authRoutes);
router.use(testRoutes);

// Payment microservice proxy
// POST /payment/dealers => POST /dealers at the payment microservice
router.use("/paymentMicroservice", microservicePaymentProxy);

export default router;

