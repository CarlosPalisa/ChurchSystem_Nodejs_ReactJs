/* File: src/models/Curso.js */
import mongoose, { model } from 'mongoose';
const { Schema } = mongoose;


const ParticipanteSchema = new Schema({
miembroId: { type: Schema.Types.ObjectId, ref: 'Miembro' },
estado: { type: String, enum: ['en_progreso', 'finalizado'], default: 'en_progreso' }
}, { _id: true });


const CursoSchema = new Schema({
nombre: { type: String, required: true },
descripcion: String,
iglesiaId: { type: Schema.Types.ObjectId, ref: 'Iglesia' },
fechaInicio: Date,
fechaFin: Date,
participantes: [ParticipanteSchema]
}, { timestamps: true });


export default model('Curso', CursoSchema);