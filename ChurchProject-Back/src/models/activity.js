import mongoose from "mongoose";

const ActivitySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    people: { type: String, required: true },
    gender: { type: String },
    type: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServiceChurches",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Activity", ActivitySchema);