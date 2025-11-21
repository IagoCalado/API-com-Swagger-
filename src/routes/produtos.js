const express = require('express');
const router = express.Router();
const ProdutoController = require('../controllers/ProdutoController');

// GET /produtos - Listar todos os produtos
router.get('/', ProdutoController.listarProdutos);

// GET /produtos/:id - Buscar produto por ID
router.get('/:id', ProdutoController.buscarProdutoPorId);

module.exports = router;