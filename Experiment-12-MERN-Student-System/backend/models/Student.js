import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true, minlength: 2 },
  age: { type: Number, required: true, min: 1, max: 120 },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true, versionKey: false });

export default mongoose.model("MernStudent", studentSchema);
