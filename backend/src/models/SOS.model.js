import mongoose, { Schema } from "mongoose";

const sosSchema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    latitude: {
      type: Number,
      required: true,
    },

    longitude: {
      type: Number,
      required: true,
    },

    message: {
      type: String,
      default: "Emergency Alert",
    },

    status: {
      type: String,
      enum: ["active", "resolved"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

export const SOS =
  mongoose.models.SOS || mongoose.model("SOS", sosSchema);