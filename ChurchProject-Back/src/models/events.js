/* File: src/models/Evento.js */
import mongoose, { model } from 'mongoose';
const { Schema } = mongoose;


const EventSchema = new Schema({
name: { type: String, required: true },    
church: { type: Schema.Types.ObjectId, ref: 'churches', required: true },
dateEnd:{type: Date, }, //required: true
dateInit:{type: Date, required: true},
hoursOfEnd: { type: String}, //, required: true 
hoursOfInit: { type: String, required: true },
location: {type: String, required: true},
duration: {type: String},
activity: { type: Schema.Types.ObjectId, ref: 'activities', required: true }

}, { timestamps: true });

export default model('Event', EventSchema);


