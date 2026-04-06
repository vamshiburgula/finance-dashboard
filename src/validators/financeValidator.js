import { body, query } from "express-validator";
import {
  AvailableFinanceTypes,
  AvailableFinanceCategories,
} from "../utils/constants.js";

export const createFinanceValidator = () => [
  body("amount")
    .isFloat({ gt: 0 })
    .withMessage("Amount must be greater than 0"),

  body("type")
    .isIn(AvailableFinanceTypes)
    .withMessage("Invalid type"),

  body("category")
    .isIn(AvailableFinanceCategories)
    .withMessage("Invalid category"),

  body("date").optional().isISO8601(),

  body("note").optional().isLength({ max: 500 }),
];

export const queryFinanceValidator = () => [
  query("page").optional().isInt({ min: 1 }),
  query("limit").optional().isInt({ min: 1, max: 100 }),
  query("type").optional().isIn(AvailableFinanceTypes),
  query("category").optional().isIn(AvailableFinanceCategories),
  query("search").optional().isString(),
];

export const updateFinanceValidator = () => [
  body("amount").optional().isFloat({ gt: 0 }),

  body("type")
    .optional()
    .isIn(AvailableFinanceTypes)
    .withMessage("Invalid type"),

  body("category")
    .optional()
    .isIn(AvailableFinanceCategories)
    .withMessage("Invalid category"),

  body("date").optional().isISO8601(),

  body("note").optional().isLength({ max: 500 }),
];