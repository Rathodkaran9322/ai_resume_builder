import mongoose from "mongoose";

const JobApplicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    location: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Applied", "Interview", "Offer", "Rejected"],
      default: "Applied",
    },
    appliedDate: { type: String, default: "" },
    notes: { type: String, default: "" },
    profileId: { type: String, default: "" },
  },
  { timestamps: true }
);

export const JobApplication = mongoose.model("JobApplication", JobApplicationSchema);