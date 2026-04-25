import type { Request, Response } from 'express';
import { PizzasModel } from '@/models/pizzas/pizzasModel';
import { PizzaService } from '@/services/pizzas/pizzaService';
import { generateId } from '@/utils/generateId';

export class PizzasController {
    private model = new PizzasModel();

    async getAllPizzas(req: Request, res: Response) {
        try {
            const pizzas = await this.model.getAllPizzas();
            res.status(200).json({ data: pizzas });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener pizzas' });
        }
    }

    async getPizzasById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const pizzas = await this.model.getPizzasById(id);
            if (!pizzas || (Array.isArray(pizzas) && pizzas.length === 0)) {
                return res.status(404).json({ error: 'Pizza no encontrada' });
            }
            res.status(200).json({ data: pizzas });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener pizza' });
        }
    }

    async getProductosByCategoria(req: Request, res: Response) {
        try {
            const { categoriaId } = req.params;
            const productos = await this.model.getProductosByCategoria(categoriaId);
            res.status(200).json({ data: productos });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener productos por categoría' });
        }
    }

    async getProductosByMenu(req: Request, res: Response) {
        try {
            const { menuId } = req.params;
            const productos = await this.model.getProductosByMenu(menuId);
            res.status(200).json({ data: productos });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener productos por menú' });
        }
    }

    async createPizzas(req: Request, res: Response) {
        try {
            const product = req.body;
            
            if (!product.nombre || !product.menu_id || !product.categoria_id || !product.publicado_por) {
                return res.status(400).json({ error: 'Faltan campos requeridos' });
            }
            
            const newProduct = await new PizzaService().createPizzas(product);
            res.status(201).json({ data: newProduct });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear producto' });
        } 
    }

    async updatePizzas(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const product = req.body;
            
            const updatedProduct = await this.model.updatePizzas(id, product);
            res.status(200).json({ data: updatedProduct });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar producto' });
        }
    }

    async deletePizzas(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.model.deletePizzas(id);
            res.status(200).json({ message: 'Producto eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar producto' });
        }
    }
}
