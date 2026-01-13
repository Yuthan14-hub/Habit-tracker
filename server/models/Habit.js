import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    days: { type: [Boolean], default: Array(7).fill(false) },
  },
  { timestamps: true }
);

export default mongoose.model("Habit", habitSchema);
