import mongoose, { Schema } from "mongoose";
import {
  AvailableFinanceTypes,
  AvailableFinanceCategories,
} from "../utils/constants.js";

const financeSchema = new Schema(
  {
    amount: {
      type: Number,
      required: true,
      min: [0, "Amount must be positive"],
    },

    type: {
      type: String,
      enum: AvailableFinanceTypes,
      required: true,
    },

    category: {
      type: String,
      enum: AvailableFinanceCategories,
      required: true,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    note: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true },
);

// Indexing for performance
financeSchema.index({ note: "text", category: "text" });
financeSchema.index({ createdBy: 1, date: -1 });
financeSchema.index({ category: 1 });
financeSchema.index({ type: 1 });

export const Finance = mongoose.model("Finance", financeSchema);
