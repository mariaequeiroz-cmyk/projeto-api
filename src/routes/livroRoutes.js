import { Router } from 'express';
import { 
    listarLivros, 
    buscarLivro, 
    cadastrarLivro, 
    atualizarLivro, 
    removerLivro 
} from '../controllers/livroController.js';

const router = Router();

// Rota para listar todos os livros (GET)
router.get('/', listarLivros);

// Rota para buscar um livro específico pelo ID (GET)
router.get('/:id', buscarLivro);

// Rota para cadastrar um novo livro (POST)
router.post('/', cadastrarLivro);

// Rota para atualizar os dados de um livro pelo ID (PUT)
router.put('/:id', atualizarLivro);

// Rota para deletar um livro pelo ID (DELETE)
router.delete('/:id', removerLivro);

// ESTA LINHA ABAIXO É A MAIS IMPORTANTE QUE RESOLVE O ERRO:
export default router;