/* File: src/models/Miembro.js */
import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const MiembroSchema = new Schema({
  // Datos personales
  name: { type: String, required: true },
  lastName: { type: String, required: true },
  dni: { type: String, unique: true, sparse: true },
  phone: String,
  birthPlace: String,
  birthDate: Date,
  memberCivilState: String,
  job: String,
  email: { type: String, lowercase: true, trim: true },
  membership: { type: String, default: 'activo' },

  // Dirección
  adressStreet: String,
  adressNumber: String,
  adressNeverhood: String,
  adressFlat: String,
  adressNumDpto: String,

  // Información eclesiástica
  isBaptized: { type: Boolean, default: false },
  otherChurchName: String,
  otherChurchAddress: String,
  otherChurchCity: String,
  otherChurchProvince: String,
  otherChurchPastor: String,

  // Notas
  notes: String,

  // Relaciones
  churchId: { type: Schema.Types.ObjectId, ref: 'Church' },
  familyGroupId: { type: Schema.Types.ObjectId, ref: 'FamilyGroup' },
  roles: [String]
}, { timestamps: true });

export default model('Miembro', MiembroSchema);


// import mongoose from 'mongoose';
// const { Schema, model } = mongoose;

// const MiembroSchema = new Schema({
//   nombre: String,
//   apellido: String,
//   fechaNacimiento: Date,
//   iglesiaId: { type: Schema.Types.ObjectId, ref: 'Iglesia' },
//   familiaId: { type: Schema.Types.ObjectId, ref: 'Familia' },
//   roles: [String]
// }, { timestamps: true });

// export default model('Miembro', MiembroSchema);


// export default model('Miembro', MiembroSchema);