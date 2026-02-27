// routes/clinicalRoutes.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { users, patients } = require('../db');
const { verifyToken, checkRole, JWT_SECRET } = require('../middleware/auth');

// --- LOGIN (Autenticación) ---
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    
    // Buscar usuario simulado
    const user = users.find(u => u.email === email);
    
    if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ message: 'Credenciales incorrectas' });
    }

    // Generar Token incluyendo el ROL
    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role }, 
        JWT_SECRET, 
        { expiresIn: '1h' } // Política de expiración
    );

    res.json({ token, role: user.role, name: user.name });
});

// --- LISTAR PACIENTES (Solo Doctores y Admins) ---
// Un enfermero NO debería ver esto si intentara llamar a la API directamente
router.get('/pacientes', verifyToken, checkRole('doctor', 'admin'), (req, res) => {
    // Lógica adicional: Un doctor solo ve SUS pacientes (prevención de acceso horizontal)
    if (req.user.role === 'doctor') {
        const misPacientes = patients.filter(p => p.doctorId === req.user.id);
        return res.json(misPacientes);
    }
    
    // Admin ve todos
    res.json(patients);
});

// --- ELIMINAR PACIENTE (Solo Admin) ---
// Prueba de elevación: Si un doctor intenta borrar, debe fallar
router.delete('/pacientes/:id', verifyToken, checkRole('admin'), (req, res) => {
    const { id } = req.params;
    // Simular borrado
    res.json({ message: `Paciente ${id} eliminado exitosamente por ADMIN.` });
});

// --- CREAR PACIENTE (Solo Doctores y Admins) ---
router.post('/pacientes', verifyToken, checkRole('doctor', 'admin'), (req, res) => {
    const nuevoPaciente = { id: Date.now(), ...req.body, doctorId: req.user.id };
    res.status(201).json({ message: 'Paciente creado', data: nuevoPaciente });
});

module.exports = router;