/* File: src/seed/seed.js */
// Simple seeder: create a central sede and one anexo and a pastor
import dotenv from 'dotenv';
dotenv.config();

import { connectDB } from '../config/db.js';
import Iglesia from '../models/church.js';
import Miembro from '../models/members.js'; // asumimos que creaste este modelo

async function seed() {
  await connectDB();

  console.log('🧹 Limpiando datos existentes (solo para dev)');
  await Iglesia.deleteMany({});
  await Miembro.deleteMany({});

  console.log('🏗 Creando Sede Central');
  const sede = await Iglesia.create({
    nombre: 'Sede Central',
    tipo: 'central',
    direccion: 'Av. Principal 1'
  });

  console.log('🧑‍✈️ Creando Pastor Principal');
  const pastor = await Miembro.create({
    nombre: 'Pastor',
    apellido: 'Principal',
    fechaNacimiento: new Date('1970-01-01'),
    iglesiaId: sede._id,
    roles: ['pastor', 'lider']
  }); 
  

  sede.pastorPrincipalId = pastor._id;
  sede.departamentos = [
    { nombre: 'Juveniles', liderId: pastor._id },
    { nombre: 'Adultos Mayores' }
  ];

  await sede.save();

  console.log('🏗 Creando un Anexo');
  const anexo = await Iglesia.create({
    nombre: 'Anexo Norte',
    tipo: 'anexo',
    direccion: 'Calle Norte 123'
  });
  console.log('🏗 Creando un Anexo2');
  const anexo2 = await Iglesia.create({
    nombre: 'Anexo Sur',
    tipo: 'anexo',
    direccion: 'Calle Sur 123'
  });

  console.log('🧑‍✈️ Creando Miembro');
  const miembro1 = await Miembro.create({
    nombre: 'Juan',
    apellido: 'Perez',
    fechaNacimiento: new Date('1976-10-01'),
    iglesiaId: anexo._id,
    roles: ['miembro']
  });

  console.log('✅ Seed finalizado');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
