import { Router } from "express";
import { getDashboard } from "../controllers/dashboardController.js";
import { verifyJWT } from "../middlewares/auth.middlewares.js";

const router = Router();
router.get("/", verifyJWT, getDashboard);
export default router;