import { Finance } from "../models/financeModel.js";
import { asyncHandler } from "../utils/async-Handler.js";
import { ApiResponse } from "../utils/api-response.js";

export const getDashboard = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const match = {
    createdBy: userId,
    isDeleted: false,
  };

  const [totals, categoryWise, trendsRaw, recent] = await Promise.all([
    // totals
    Finance.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" },
        },
      },
    ]),

    // category
    Finance.aggregate([
      { $match: match },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
    ]),

    // monthly trends
    Finance.aggregate([
      { $match: match },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
            type: "$type",
          },
          total: { $sum: "$amount" },
        },
      },
    ]),

    // recent
    Finance.find(match).sort({ date: -1 }).limit(5),
  ]);

  let income = 0;
  let expense = 0;

  totals.forEach((t) => {
    if (t._id === "income") income = t.total;
    if (t._id === "expense") expense = t.total;
  });

  const formattedTrends = Object.values(
    trendsRaw.reduce((acc, item) => {
      const { year, month, type } = item._id;

      const key = `${year}-${String(month).padStart(2, "0")}`;

      if (!acc[key]) {
        acc[key] = {
          period: key,
          income: 0,
          expense: 0,
        };
      }

      acc[key][type] = item.total;

      return acc;
    }, {}),
  ).sort((a, b) => new Date(a.period) - new Date(b.period));

  return res.status(200).json(
    new ApiResponse(200, {
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense,
      categoryWise,
      trends: formattedTrends,
      recent,
    }),
  );
});
