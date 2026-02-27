// db.js
const bcrypt = require('bcryptjs');

// Simulamos contraseñas hasheadas (ej. "123456")
const hashPassword = bcrypt.hashSync("123456", 10);

const users = [
    { id: 1, email: 'doctor@clinica.com', password: hashPassword, role: 'doctor', name: 'Dr. House' },
    { id: 2, email: 'admin@clinica.com', password: hashPassword, role: 'admin', name: 'Admin General' },
    { id: 3, email: 'enfermero@clinica.com', password: hashPassword, role: 'enfermero', name: 'Enf. Joy' }
];

// Simulación de pacientes (Datos sensibles)
const patients = [
    { id: 101, name: 'Juan Pérez', diagnosis: 'Parkinson Etapa 2', doctorId: 1 },
    { id: 102, name: 'Maria Lopez', diagnosis: 'Alzheimer Leve', doctorId: 1 },
    { id: 103, name: 'Carlos Ruiz', diagnosis: 'Esclerosis Múltiple', doctorId: 99 } // Paciente de otro doctor
];

module.exports = { users, patients };