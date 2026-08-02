import mongoose, { Schema } from "mongoose";

const incidentSchema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Harassment",
        "Stalking",
        "Theft",
        "Assault",
        "Unsafe Area",
        "Others",
      ],
    },

    description: {
      type: String,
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
    image : {
      type: String,
    },
    status: {
      type: String,
      enum: ["Pending", "Under Review", "Resolved"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

export const Incident =
  mongoose.models.Incident || mongoose.model("Incident", incidentSchema);