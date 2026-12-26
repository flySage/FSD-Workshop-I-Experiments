import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Student from "./models/Student.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => res.status(200).json({ message: "Student Management API is running." }));
app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));

app.get("/api/students", async (req, res, next) => {
  try { return res.status(200).json(await Student.find().sort({ createdAt: -1 })); }
  catch (error) { return next(error); }
});

app.post("/api/students", async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Roll number already exists." });
    if (error.name === "ValidationError" || error.name === "CastError") return res.status(400).json({ message: error.message });
    return next(error);
  }
});

app.put("/api/students/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid student ID." });
    const fields = ["rollNo", "name", "age", "branch"];
    const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => fields.includes(key)));
    if (!Object.keys(update).length) return res.status(400).json({ message: "Provide fields to update." });
    const student = await Student.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ message: "Student not found." });
    return res.status(200).json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Roll number already exists." });
    if (error.name === "ValidationError" || error.name === "CastError") return res.status(400).json({ message: error.message });
    return next(error);
  }
});

app.delete("/api/students/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid student ID." });
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found." });
    return res.status(200).json({ message: "Student deleted", student });
  } catch (error) { return next(error); }
});

app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) return res.status(400).json({ message: "Invalid JSON request body." });
  console.error(error);
  return res.status(500).json({ message: "Internal server error." });
});

async function start() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required. Copy .env.example to .env.");
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");
  app.listen(PORT, "0.0.0.0", () => console.log(`Student API running on port ${PORT}`));
}
start().catch((error) => {
  console.error("Backend startup failed:", error.message);
  process.exit(1);
});
