let autores = [
    { id: 1, nome: "Machado de Assis", nacionalidade: "Brasileira", data_nascimento: "1839-06-21", biografia: "Um dos maiores nomes da literatura brasileira." }
];

export const listarAutores = (req, res) => {
    res.json(autores);
};

export const cadastrarAutor = (req, res) => {
    const { nome, nacionalidade, data_nascimento, biografia } = req.body;
    const novoAutor = { id: autores.length + 1, nome, nacionalidade, data_nascimento, biografia };
    autores.push(novoAutor);
    res.status(201).json({ mensagem: "Autor cadastrado com sucesso", autor: novoAutor });
};

export const removerAutor = (req, res) => {
    const { id } = req.params;
    autores = autores.filter(a => a.id !== parseInt(id));
    res.json({ mensagem: `Autor com ID ${id} removido com sucesso` });
};