import express from 'express';
import type { Request, Response } from 'express';
import { MenuController } from '@/controllers/menu/MenuController';

const router = express.Router();
const menuController = new MenuController();

// Obtener todos los menús
router.get('/menu', (req: Request, res: Response) => {
    menuController.getAllMenu(req, res);
});

// Obtener menú por ID
router.get('/menu/:id', (req: Request, res: Response) => {
    menuController.getMenuById(req, res);
});

// Obtener menú activo
router.get('/menu/activo', (req: Request, res: Response) => {
    menuController.getMenuActivo(req, res);
});

// Crear menú
router.post('/menu', (req: Request, res: Response) => {
    menuController.createMenu(req, res);
});

// Actualizar menú
router.patch('/menu/:id', (req: Request, res: Response) => {
    menuController.updateMenu(req, res);
});

// Eliminar menú
router.delete('/menu/:id', (req: Request, res: Response) => {
    menuController.deleteMenu(req, res);
});

const RouterMenu = router as express.Router;
export default RouterMenu;