import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const uri = process.env.MONGODB_URI;
app.use(express.json());

const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 1, max: 120 },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true });
const Student = mongoose.model("DockerStudent", studentSchema);

app.get("/", (req, res) => res.status(200).type("text").send("Student API is running in Docker"));
app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));
app.get("/students", async (req, res, next) => {
  try { res.status(200).json(await Student.find().sort({ rollNo: 1 })); }
  catch (error) { next(error); }
});
app.post("/students", async (req, res, next) => {
  try { res.status(201).json(await Student.create(req.body)); }
  catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Roll number already exists." });
    if (error.name === "ValidationError") return res.status(400).json({ message: error.message });
    next(error);
  }
});
app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: "Internal server error." });
});

async function start() {
  if (!uri) throw new Error("MONGODB_URI is required.");
  await mongoose.connect(uri);
  console.log("MongoDB connected");
  app.listen(PORT, "0.0.0.0", () => console.log(`API running on port ${PORT}`));
}
start().catch((error) => {
  console.error("Startup failed:", error.message);
  process.exit(1);
});
