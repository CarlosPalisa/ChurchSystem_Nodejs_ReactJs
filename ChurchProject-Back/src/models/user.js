import mongoose from "mongoose";
const { Schema } = mongoose;

const UserSchema = new mongoose.Schema({
  member: { type: Schema.Types.ObjectId, ref: 'Miembro', required: true },
  church: { type: Schema.Types.ObjectId, ref: 'Church', required: true },
  userName: {type: String},
  password: { type: String, require: true},
  type: {type: String, require: true}
}, {
  timestamps: true
});

export default mongoose.model("User", UserSchema);