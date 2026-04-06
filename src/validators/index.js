import { body } from "express-validator";

//sign-up validator
const userRegistrationValidator = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is Required")
      .isEmail()
      .withMessage("Invalid Email"),
    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username field is required")
      .isLowercase()
      .withMessage("Username must be in Lower Case only")
      .isLength({ min: 3 })
      .withMessage("Username must be atleast 3 characters long"),
    body("password")
      .trim()
      .notEmpty()
      .withMessage("Password Field is required"),
    body("fullname").optional().trim(),
  ];
};

//Login validator

const userLoginValidator = () => {
  return [
    body("email").optional().isEmail().withMessage("Invalid Login Credentials"),
    body("password").notEmpty().withMessage("Password Field is required"),
  ];
};

//password change validator

const userChangeCurrentPasswordValidator = () => {
  return [
    body("oldPassword").notEmpty().withMessage("Enter your Previous Password"),
    body("newPassword").notEmpty().withMessage("New Password is required"),
  ];
};

//forgot password validator

const userForgotPasswordValidator = () => {
  return [
    body("email")
      .notEmpty()
      .withMessage("Email field is required")
      .isEmail()
      .withMessage("Invalid Email"),
  ];
};

// reset password validator

const userResetForgotPasswordValidator = () => {
  return [
    body("newPassword").notEmpty().withMessage("Password Field is required"),
  ];
};

export {
  userRegistrationValidator,
  userLoginValidator,
  userChangeCurrentPasswordValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
};
