// Dados simulados em memória
let livros = [
    { 
        id: 1, 
        titulo: "Dom Casmurro", 
        ano_publicacao: 1899, 
        genero: "Romance", 
        isbn: "9788535914849", 
        autor_id: 1 
    }
];

// 1. Listar todos os livros
export const listarLivros = (req, res) => {
    res.json(livros);
};

// 2. Buscar um livro específico pelo ID
export const buscarLivro = (req, res) => {
    const { id } = req.params;
    const livro = livros.find(l => l.id === parseInt(id));
    
    if (!livro) {
        return res.status(404).json({ mensagem: "Livro não encontrado" });
    }
    
    res.json(livro);
};

// 3. Cadastrar um novo livro
export const cadastrarLivro = (req, res) => {
    const { titulo, ano_publicacao, genero, isbn, autor_id } = req.body;
    
    const novoLivro = { 
        id: livros.length + 1, 
        titulo, 
        ano_publicacao, 
        genero, 
        isbn, 
        autor_id 
    };
    
    livros.push(novoLivro);
    res.status(201).json({ mensagem: "Livro cadastrado com sucesso", livro: novoLivro });
};

// 4. Atualizar os dados de um livro (A FUNÇÃO QUE ESTAVA DANDO ERRO!)
export const atualizarLivro = (req, res) => {
    const { id } = req.params;
    const { titulo, ano_publicacao, genero, isbn, autor_id } = req.body;
    
    const index = livros.findIndex(l => l.id === parseInt(id));
    
    if (index === -1) {
        return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    livros[index] = { id: parseInt(id), titulo, ano_publicacao, genero, isbn, autor_id };
    res.json({ mensagem: "Livro atualizado com sucesso", livro: livros[index] });
};

// 5. Deletar um livro
export const removerLivro = (req, res) => {
    const { id } = req.params;
    
    livros = livros.filter(l => l.id !== parseInt(id));
    
    res.json({ mensagem: `Livro com ID ${id} removido com sucesso` });
};