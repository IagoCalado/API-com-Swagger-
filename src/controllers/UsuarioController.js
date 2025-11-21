const UsuarioModel = require('../models/Usuario');

const UsuarioController = {
  // GET /usuarios - Listar todos os usuários
  listarUsuarios(req, res) {
    try {
      const usuarios = UsuarioModel.findAll();
      
      res.status(200).json({
        success: true,
        data: usuarios,
        total: usuarios.length
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro interno do servidor',
        message: 'Não foi possível buscar os usuários'
      });
    }
  },

  // POST /usuarios - Criar novo usuário
  criarUsuario(req, res) {
    try {
      const { nome, email } = req.body;

      // Validação dos dados
      if (!nome || !email) {
        return res.status(400).json({
          error: 'Dados inválidos',
          message: 'Nome e email são obrigatórios'
        });
      }

      // Validação de email simples
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          error: 'Email inválido',
          message: 'Formato de email inválido'
        });
      }

      // Verificar se email já existe
      if (UsuarioModel.existsByEmail(email)) {
        return res.status(400).json({
          error: 'Email já cadastrado',
          message: 'Já existe um usuário com este email'
        });
      }

      // Criar usuário
      const novoUsuario = UsuarioModel.create({ nome, email });

      res.status(201).json({
        success: true,
        data: novoUsuario,
        message: 'Usuário criado com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro interno do servidor',
        message: 'Não foi possível criar o usuário'
      });
    }
  }
};

module.exports = UsuarioController;