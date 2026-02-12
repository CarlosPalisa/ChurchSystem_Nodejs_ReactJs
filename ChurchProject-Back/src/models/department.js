import mongoose from "mongoose";
const { Schema } = mongoose;

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true }

}, {
  timestamps: true
});

export default mongoose.model("Department", departmentSchema);