const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/UsuarioController');

// GET /usuarios - Listar todos os usuários
router.get('/', UsuarioController.listarUsuarios);

// POST /usuarios - Criar novo usuário
router.post('/', UsuarioController.criarUsuario);

module.exports = router;