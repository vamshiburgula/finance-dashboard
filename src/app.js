import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
import healthcheckRouter from "./routes/healthcheck.route.js";
//import { healthCheck } from "./controllers/healthcheck.controller.js";
import authRouter from "./routes/authRoutes.js";
import {apiLimiter, authLimiter} from "./middlewares/rateLimiter.js"
import { errorHandler } from "./middlewares/error.middleware.js";
import userRoutes from "./routes/userRoutes.js";
import financeRoutes from "./routes/financeRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

const app = express();

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());
app.use(helmet());
app.use(morgan("dev"));

//CORS

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "UPDATE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use("/api", apiLimiter);
app.use("/api/v1/auth", authLimiter);
app.use("/api/v1/healthcheck", healthcheckRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/finance", financeRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.send(`Welcome to my app`);
});

export default app;
