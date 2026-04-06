import { User } from "../models/userModel.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-Handler.js";
import { ApiError } from "../utils/error.js";
import { AvailableUserRoles } from "../utils/constants.js";
// GET ALL USERS (admin only)
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password -refreshToken");

  return res.status(200).json(new ApiResponse(200, users, "Users fetched"));
});

// UPDATE ROLE
export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!AvailableUserRoles.includes(role)) {
    throw new ApiError(400, "Invalid role");
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true },
  ).select("-password");

  if (!user) throw new ApiError(404, "User not found");

  return res.status(200).json(new ApiResponse(200, user, "Role updated"));
});

// SOFT DEACTIVATE USER
export const toggleUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) throw new ApiError(404, "User not found");

  user.status = user.status === "active" ? "inactive" : "active";
  await user.save();

  return res
    .status(200)
    .json(new ApiResponse(200, user, "User status updated"));
});
