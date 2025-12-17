import { createProxyMiddleware } from "http-proxy-middleware";

export const microservicePaymentProxy = createProxyMiddleware({
    target: process.env.MICROSERVICE_PAYMENT_URL!,
    changeOrigin: true,
    pathRewrite: {
        "^/paymentMicroservice": ""
    }
})