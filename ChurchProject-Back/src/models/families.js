/* File: src/models/Familia.js */
import mongoose, { model } from 'mongoose';
const { Schema } = mongoose;


const IntegranteSchema = new Schema({
miembroId: { type: Schema.Types.ObjectId, ref: 'Miembro' }, // adult
nombre: String, // child name OR placeholder like 'familia_perez_hijo1'
fechaNacimiento: Date,
relacion: String // padre, madre, hijo, hija, etc.
}, { _id: true });


const FamiliaSchema = new Schema({
apellidoFamilia: { type: String, required: true },
direccion: String,
iglesiaId: { type: Schema.Types.ObjectId, ref: 'Iglesia' },
integrantes: [IntegranteSchema]
}, { timestamps: true });


export default model('Familia', FamiliaSchema);