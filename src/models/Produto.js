// Modelo Produto - simulação de banco de dados em memória
class Produto {
  constructor(id, nome, preco, categoria, disponivel = true) {
    this.id = id;
    this.nome = nome;
    this.preco = preco;
    this.categoria = categoria;
    this.disponivel = disponivel;
  }
}

// Base de dados simulada
let produtos = [
  new Produto(1, 'Notebook Dell Inspiron', 2500.99, 'Eletrônicos', true),
  new Produto(2, 'Mouse Logitech MX Master', 299.90, 'Eletrônicos', true),
  new Produto(3, 'Cadeira Gamer', 899.99, 'Móveis', true),
  new Produto(4, 'Monitor 24" Full HD', 599.99, 'Eletrônicos', false),
  new Produto(5, 'Teclado Mecânico RGB', 349.90, 'Eletrônicos', true)
];

// Métodos do modelo
const ProdutoModel = {
  // Buscar todos os produtos
  findAll() {
    return produtos;
  },

  // Buscar produto por ID
  findById(id) {
    return produtos.find(produto => produto.id === parseInt(id));
  },

  // Buscar produtos por categoria
  findByCategoria(categoria) {
    return produtos.filter(produto => 
      produto.categoria.toLowerCase().includes(categoria.toLowerCase())
    );
  },

  // Buscar apenas produtos disponíveis
  findAvailable() {
    return produtos.filter(produto => produto.disponivel);
  }
};

module.exports = ProdutoModel;