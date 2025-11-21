const ProdutoModel = require('../models/Produto');

const ProdutoController = {
  // GET /produtos - Listar todos os produtos
  listarProdutos(req, res) {
    try {
      const { categoria, disponivel } = req.query;
      let produtos;

      // Filtrar por categoria se informada
      if (categoria) {
        produtos = ProdutoModel.findByCategoria(categoria);
      } 
      // Filtrar apenas produtos disponíveis se solicitado
      else if (disponivel === 'true') {
        produtos = ProdutoModel.findAvailable();
      } 
      // Retornar todos os produtos
      else {
        produtos = ProdutoModel.findAll();
      }

      res.status(200).json({
        success: true,
        data: produtos,
        total: produtos.length,
        filtros: {
          categoria: categoria || 'todas',
          disponivel: disponivel || 'todos'
        }
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro interno do servidor',
        message: 'Não foi possível buscar os produtos'
      });
    }
  },

  // GET /produtos/:id - Buscar produto por ID
  buscarProdutoPorId(req, res) {
    try {
      const { id } = req.params;
      const produto = ProdutoModel.findById(id);

      if (!produto) {
        return res.status(404).json({
          error: 'Produto não encontrado',
          message: `Não foi possível encontrar o produto com ID ${id}`
        });
      }

      res.status(200).json({
        success: true,
        data: produto
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro interno do servidor',
        message: 'Não foi possível buscar o produto'
      });
    }
  }
};

module.exports = ProdutoController;