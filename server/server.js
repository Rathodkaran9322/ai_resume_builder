import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import resumesRouter from "./routes/resumes.js";
import jobsRouter from "./routes/jobs.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
  res.json({ ok: true, message: "AI Resume Builder API is running" });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, db: "ai_resume_builder" });
});

app.use("/api/resumes", resumesRouter);
app.use("/api/jobs", jobsRouter);

const port = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  });