import { Router } from "express";
import { ResumeProfile } from "../models/ResumeProfile.js";

const router = Router();

// Get all resume profiles
router.get("/", async (req, res) => {
  try {
    const profiles = await ResumeProfile.find().sort({ createdAt: 1 });
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create or update a resume profile (upsert)
router.put("/:profileId", async (req, res) => {
  try {
    const { profileId } = req.params;
    const updated = await ResumeProfile.findOneAndUpdate(
      { profileId },
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a resume profile
router.delete("/:profileId", async (req, res) => {
  try {
    await ResumeProfile.deleteOne({ profileId: req.params.profileId });
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;