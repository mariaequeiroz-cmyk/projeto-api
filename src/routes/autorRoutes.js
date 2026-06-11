import { Router } from 'express';
import { listarAutores, cadastrarAutor, removerAutor } from '../controllers/autorController.js';

const router = Router();

// Rotas dos autores
router.get('/', listarAutores);
router.post('/', cadastrarAutor);
router.delete('/:id', removerAutor);

// ESSA LINHA ABAIXO É A QUE ESTÁ FALTANDO E CORRIGE O ERRO:
export default router;