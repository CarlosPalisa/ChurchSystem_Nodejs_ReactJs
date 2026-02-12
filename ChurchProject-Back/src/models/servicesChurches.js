/* File: src/models/ServicesChurches.js */
import mongoose, { model } from 'mongoose';
const { Schema } = mongoose;


const ServiceChurchesSchema = new Schema({
name: { type: String, required: true },    
description:{type: String, required: true }, 
gender:{type: String, required: true},
people: { type: String, required: true},  


}, { timestamps: true });

export default model('ServiceChurches', ServiceChurchesSchema);