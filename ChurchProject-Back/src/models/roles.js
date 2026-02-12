/* File: src/models/roles.js */
import mongoose, { model } from 'mongoose';
const { Schema } = mongoose;


const RolesSchema = new Schema({
name: { type: String, required: true },
hierarchy: {type: Number, required: true},    
description: {type: String, require: true},
}, { timestamps: true });

export default model('Roles', RolesSchema);