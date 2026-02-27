// middleware/auth.js
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'mi_secreto_super_seguro_cambiar_en_produccion'; // Configurar en variables de entorno

// 1. Middleware para verificar si el token es válido
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Formato: "Bearer <token>"

    if (!token) {
        return res.status(401).json({ message: 'Acceso denegado: No se proporcionó token.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Adjuntamos la info del usuario (id, role) a la request
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Token inválido o expirado.' });
    }
};

// 2. Middleware para verificar Roles (Control de Acceso)
const checkRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            // AQUÍ SE PREVIENE LA ELEVACIÓN DE PRIVILEGIOS
            return res.status(403).json({ 
                message: 'Acceso denegado: No tienes los privilegios necesarios para realizar esta acción.',
                requiredRoles: allowedRoles,
                yourRole: req.user ? req.user.role : 'none'
            });
        }
        next();
    };
};

module.exports = { verifyToken, checkRole, JWT_SECRET };