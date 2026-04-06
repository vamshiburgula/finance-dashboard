import { Router } from "express";
import {
  createFinance,
  getFinance,
  updateFinance,
  deleteFinance,
} from "../controllers/financeController.js";

import { verifyJWT, authorizeRoles } from "../middlewares/auth.middlewares.js";

import { validate } from "../middlewares/validator.middleware.js";
import {
  createFinanceValidator,
  queryFinanceValidator,
  updateFinanceValidator
} from "../validators/financeValidator.js";

const router = Router();

router.use(verifyJWT);

// viewer + analyst + admin
router.get(
  "/",
  authorizeRoles("viewer", "analyst", "admin"),
  queryFinanceValidator(),
  validate,
  getFinance,
);

// admin only
router.post(
  "/",
  authorizeRoles("admin"),
  createFinanceValidator(),
  validate,
  createFinance,
);

router.patch(
  "/:id",
  authorizeRoles("admin"),
  updateFinanceValidator(),   // ✅ correct
  validate,
  updateFinance,
);
router.delete("/:id", authorizeRoles("admin"), deleteFinance);

export default router;
