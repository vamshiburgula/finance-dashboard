import { Router } from "express";
import {
  getAllUsers,
  updateUserRole,
  toggleUserStatus,
} from "../controllers/userController.js";

import {
  verifyJWT,
  authorizeRoles,
} from "../middlewares/auth.middlewares.js";

const router = Router();

// Admin only routes
router.use(verifyJWT, authorizeRoles("admin"));

router.get("/", getAllUsers);
router.patch("/:id/role", updateUserRole);
router.patch("/:id/status", toggleUserStatus);

export default router;