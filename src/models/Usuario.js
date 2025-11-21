// Modelo Usuario - simulação de banco de dados em memória
class Usuario {
  constructor(id, nome, email) {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.createdAt = new Date().toISOString();
  }
}

// Base de dados simulada
let usuarios = [
  new Usuario(1, 'João Silva', 'joao@example.com'),
  new Usuario(2, 'Maria Santos', 'maria@example.com'),
  new Usuario(3, 'Pedro Oliveira', 'pedro@example.com')
];

let nextId = 4;

// Métodos do modelo
const UsuarioModel = {
  // Buscar todos os usuários
  findAll() {
    return usuarios;
  },

  // Buscar usuário por ID
  findById(id) {
    return usuarios.find(user => user.id === parseInt(id));
  },

  // Criar novo usuário
  create(dadosUsuario) {
    const novoUsuario = new Usuario(nextId++, dadosUsuario.nome, dadosUsuario.email);
    usuarios.push(novoUsuario);
    return novoUsuario;
  },

  // Verificar se email já existe
  existsByEmail(email) {
    return usuarios.some(user => user.email === email);
  }
};

module.exports = UsuarioModel;