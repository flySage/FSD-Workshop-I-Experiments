import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import Student from "./models/Student.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.status(200).json({ message: "Student REST API is running.", endpoints: [
    "GET /students", "POST /students", "PUT /students/:id", "DELETE /students/:id"
  ] });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.post("/students", async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Roll number already exists." });
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
});

app.get("/students", async (req, res, next) => {
  try {
    const students = await Student.find().sort({ rollNo: 1 });
    return res.status(200).json(students);
  } catch (error) { return next(error); }
});

app.put("/students/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID." });
    }
    const allowed = ["rollNo", "name", "age", "branch"];
    const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: "Provide at least one valid field to update." });
    }
    const student = await Student.findByIdAndUpdate(req.params.id, update, {
      new: true, runValidators: true, context: "query"
    });
    if (!student) return res.status(404).json({ message: "Student not found." });
    return res.status(200).json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Roll number already exists." });
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
});

app.delete("/students/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID." });
    }
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found." });
    return res.status(200).json({ message: "Student deleted", student });
  } catch (error) { return next(error); }
});

app.use((req, res) => res.status(404).json({ message: "Route not found." }));

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ message: "Invalid JSON request body." });
  }
  console.error(error);
  return res.status(500).json({ message: "Internal server error." });
});

async function start() {
  if (!MONGODB_URI) throw new Error("MONGODB_URI is missing. Copy .env.example to .env and configure it.");
  await mongoose.connect(MONGODB_URI);
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
}

start().catch((error) => {
  console.error("Application startup failed:", error.message);
  process.exit(1);
});
