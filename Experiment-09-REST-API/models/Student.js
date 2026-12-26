import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  rollNo: {
    type: String,
    required: [true, "Roll number is required."],
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: [true, "Name is required."],
    trim: true,
    minlength: [2, "Name must contain at least 2 characters."]
  },
  age: {
    type: Number,
    required: [true, "Age is required."],
    min: [1, "Age must be at least 1."],
    max: [120, "Age must not exceed 120."]
  },
  branch: {
    type: String,
    required: [true, "Branch is required."],
    trim: true
  }
}, { timestamps: true, versionKey: false });

export default mongoose.model("Student", studentSchema);
