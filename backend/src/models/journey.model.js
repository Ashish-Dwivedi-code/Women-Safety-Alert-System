import mongoose from "mongoose";

const journeySchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    destination: {
        type: String
    },

    status: {
        type: String,
        enum: ["active", "completed"],
        default: "active"
    },

    startedAt: {
        type: Date,
        default: Date.now
    },
    trackingId: {
        type: String,
        unique: true
    },
    endedAt: {
        type: Date
    }

}, {
    timestamps: true
});

export const Journey = mongoose.models.Journey || mongoose.model("Journey", journeySchema);