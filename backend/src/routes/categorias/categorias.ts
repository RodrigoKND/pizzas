import express from 'express';
import type { Request, Response } from 'express';
import { CategoriasController } from '@/controllers/categorias/CategoriasController';

const router = express.Router();
const categoriasController = new CategoriasController();

// Obtener todas las categorías
router.get('/categorias', (req: Request, res: Response) => {
    categoriasController.getAllCategorias(req, res);
});

// Obtener categorías para navbar
router.get('/categorias/navbar', (req: Request, res: Response) => {
    categoriasController.getCategoriasNavbar(req, res);
});

// Obtener categoría por ID
router.get('/categorias/:id', (req: Request, res: Response) => {
    categoriasController.getCategoriaById(req, res);
});

// Crear categoría
router.post('/categorias', (req: Request, res: Response) => {
    categoriasController.createCategoria(req, res);
});

// Actualizar categoría
router.patch('/categorias/:id', (req: Request, res: Response) => {
    categoriasController.updateCategoria(req, res);
});

// Eliminar categoría
router.delete('/categorias/:id', (req: Request, res: Response) => {
    categoriasController.deleteCategoria(req, res);
});

const RouterCategorias = router as express.Router;
export default RouterCategorias;
