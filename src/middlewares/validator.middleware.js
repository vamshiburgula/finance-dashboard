import { validationResult } from "express-validator";
import { ApiError } from "../utils/error.js";

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  const extractedErrors = {};
  errors.array().forEach((err) => {
    if (!extractedErrors[err.path]) {
      extractedErrors[err.path] = [];
    }
    extractedErrors[err.path].push({
      message: err.msg,
      value: err.value,
      location: err.location
    });
  });
  throw new ApiError(422, "Invalid data received", extractedErrors);
};
