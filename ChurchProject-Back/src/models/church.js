import mongoose from "mongoose";
const { Schema } = mongoose;

const ChurchSchema = new mongoose.Schema({
  name: { type: String, required: true },
  town: { type: String, required: true },
  pastor: { type: Schema.Types.ObjectId, ref: 'Miembro', required: true },
  adressAnexoChurch: { type: String },
  contact: { type: String },
  activities: [{ type: Schema.Types.ObjectId, ref: 'Activity', required: true}], //{ type: String }
  departments: [{ type: Schema.Types.ObjectId, ref: 'Department', required: true }], //{ type: String }
  services: [{ type: Schema.Types.ObjectId, ref: 'ServiceChurches', required: true }]
}, {
  timestamps: true
});

export default mongoose.model("Church", ChurchSchema);

