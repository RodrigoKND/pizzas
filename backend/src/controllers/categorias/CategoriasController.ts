import type { Request, Response } from 'express';
import { CategoriasModel } from '@/models/categories/categoriesModel';
import { CategoriasService } from '@/services/categorias/categoriasService';

export class CategoriasController {
    private model = new CategoriasModel();
    private service = new CategoriasService();

    async getAllCategorias(req: Request, res: Response) {
        try {
            const categorias = await this.model.getAllCategorias();
            res.status(200).json({ data: categorias });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener categorías' });
        }
    }

    async getCategoriasNavbar(req: Request, res: Response) {
        try {
            const categorias = await this.service.getCategoriasNavbar();
            res.status(200).json({ data: categorias });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener categorías del navbar' });
        }
    }

    async getCategoriaById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const categoria = await this.model.getCategoriaById(id);
            if (!categoria || (Array.isArray(categoria) && categoria.length === 0)) {
                return res.status(404).json({ error: 'Categoría no encontrada' });
            }
            res.status(200).json({ data: categoria });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener categoría' });
        }
    }

    async createCategoria(req: Request, res: Response) {
        try {
            const categoria = req.body;

            if (!categoria.nombre) {
                return res.status(400).json({ error: 'El nombre de la categoría es requerido' });
            }

            const newCategoria = await this.service.createCategoria(categoria);
            res.status(201).json({ data: newCategoria });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear categoría' });
        }
    }

    async updateCategoria(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const categoria = req.body;

            const updated = await this.model.updateCategoria(id, categoria);
            res.status(200).json({ data: updated });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar categoría' });
        }
    }

    async deleteCategoria(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.model.deleteCategoria(id);
            res.status(200).json({ message: 'Categoría eliminada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar categoría' });
        }
    }
}
