import express from 'express';
import type { Request, Response } from 'express';
import { PizzasController } from '@/controllers/pizzas/PizzasController';

const router = express.Router();
const pizzasController = new PizzasController();

// Obtener todos los productos
router.get('/productos', (req: Request, res: Response) => {
    pizzasController.getAllPizzas(req, res);
});

// Obtener producto por ID
router.get('/productos/:id', (req: Request, res: Response) => {
    pizzasController.getPizzasById(req, res);
});

// Obtener productos por categoría
router.get('/productos/categoria/:categoriaId', (req: Request, res: Response) => {
    pizzasController.getProductosByCategoria(req, res);
});

// Obtener productos por menú
router.get('/productos/menu/:menuId', (req: Request, res: Response) => {
    pizzasController.getProductosByMenu(req, res);
});

// Crear producto
router.post('/productos', (req: Request, res: Response) => {
    pizzasController.createPizzas(req, res);
});

// Actualizar producto
router.patch('/productos/:id', (req: Request, res: Response) => {
    pizzasController.updatePizzas(req, res);
});

// Eliminar producto
router.delete('/productos/:id', (req: Request, res: Response) => {
    pizzasController.deletePizzas(req, res);
});

const RouterPizza = router as express.Router;
export default RouterPizza;
