import type { Request, Response } from 'express';
import { MenuModel } from '@/models/menu/MenuModel';
import { MenuService } from '@/services/menu/menuService';

export class MenuController {
    private model = new MenuModel();
    private service = new MenuService();

    async getAllMenu(req: Request, res: Response) {
        try {
            const menu = await this.model.getAllMenu();
            res.status(200).json({ data: menu });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener menú' });
        }
    }

    async getMenuById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const menu = await this.model.getMenuById(id);
            if (!menu || (Array.isArray(menu) && menu.length === 0)) {
                return res.status(404).json({ error: 'Menú no encontrado' });
            }
            res.status(200).json({ data: menu });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener menú' });
        }
    }

    async getMenuActivo(req: Request, res: Response) {
        try {
            const menu = await this.model.getMenuActivo();
            res.status(200).json({ data: menu });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener menú activo' });
        }
    }

    async createMenu(req: Request, res: Response) {
        try {
            const menu = req.body;

            if (!menu.nombre) {
                return res.status(400).json({ error: 'El nombre del menú es requerido' });
            }

            const newMenu = await this.service.createMenu(menu);
            res.status(201).json({ data: newMenu });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear menú' });
        }
    }

    async updateMenu(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const menu = req.body;

            const updated = await this.model.updateMenu(id, menu);
            res.status(200).json({ data: updated });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar menú' });
        }
    }

    async deleteMenu(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.model.deleteMenu(id);
            res.status(200).json({ message: 'Menú eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar menú' });
        }
    }
}