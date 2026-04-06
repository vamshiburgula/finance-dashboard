import { Finance } from "../models/financeModel.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-Handler.js";
import { ApiError } from "../utils/error.js";

//create
export const createFinance = asyncHandler(async (req, res) => {
  const finance = await Finance.create({
    ...req.body,
    createdBy: req.user._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, finance, "Finance record created"));
});

//filter,search,Pagination
export const getFinance = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    type,
    category,
    search,
    startDate,
    endDate,
  } = req.query;
  const query = {
    createdBy: req.user._id,
    isDeleted: false,
  };
  if (type) query.type = type;
  if (category) query.category = category;
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }
  if (search) {
    query.$or = [
      { note: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } },
    ];
  }
  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 10;
  const skip = (pageNum - 1) * limitNum;
  const [data, total] = await Promise.all([
    Finance.find(query).sort({ date: -1 }).skip(skip).limit(limitNum),

    Finance.countDocuments(query),
  ]);
  return res.status(200).json(
    new ApiResponse(200, {
      data,
      pagination: {
        total,
        page: pageNum,
        limit:limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    }),
  );
});
// Update finance
export const updateFinance = asyncHandler(async (req, res) => {
  const query = {
    _id: req.params.id,
    isDeleted: false,
  };

  // allow admin to update any record
  if (req.user.role !== "admin") {
    query.createdBy = req.user._id;
  }

  const finance = await Finance.findOneAndUpdate(query, req.body, {
    new: true,
  });

  if (!finance) throw new ApiError(404, "Finance record not found");

  return res
    .status(200)
    .json(new ApiResponse(200, finance, "Updated successfully"));
});
//soft delete
export const deleteFinance = asyncHandler(async (req, res) => {
  const query = {
    _id: req.params.id,
    isDeleted: false,
  };

  if (req.user.role !== "admin") {
    query.createdBy = req.user._id;
  }

  const finance = await Finance.findOneAndUpdate(
    query,
    { isDeleted: true },
    { new: true },
  );

  if (!finance) throw new ApiError(404, "Finance record not found");

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Deleted successfully"));
});
