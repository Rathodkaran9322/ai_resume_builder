import mongoose from "mongoose";

const ResumeProfileSchema = new mongoose.Schema(
  {
    profileId: { type: String, required: true, unique: true, index: true },
    label: { type: String, required: true },
    isDefault: { type: Boolean, default: false },
    data: {
      fullName: { type: String, default: "KARAN RATHOD" },
      role: { type: String, default: "" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      location: { type: String, default: "" },
      summary: { type: String, default: "" },
      skills: { type: [String], default: [] },
      experience: { type: Array, default: [] },
      education: { type: Array, default: [] },
      projects: { type: Array, default: [] },
    },
  },
  { timestamps: true }
);

export const ResumeProfile = mongoose.model("ResumeProfile", ResumeProfileSchema);