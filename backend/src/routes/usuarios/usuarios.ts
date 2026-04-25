import express from 'express';
import type { Request, Response } from 'express';
import { UsuariosController } from '@/controllers/usuarios/UsuariosController';

const router = express.Router();
const usuariosController = new UsuariosController();

// Obtener todos los usuarios
router.get('/usuarios', (req: Request, res: Response) => {
    usuariosController.getAllUsuarios(req, res);
});

// Obtener usuario por ID
router.get('/usuarios/:id', (req: Request, res: Response) => {
    usuariosController.getUsuarioById(req, res);
});

// Crear usuario
router.post('/usuarios', (req: Request, res: Response) => {
    usuariosController.createUsuario(req, res);
});

// Login
router.post('/usuarios/login', (req: Request, res: Response) => {
    usuariosController.login(req, res);
});

// Actualizar usuario
router.patch('/usuarios/:id', (req: Request, res: Response) => {
    usuariosController.updateUsuario(req, res);
});

// Eliminar usuario
router.delete('/usuarios/:id', (req: Request, res: Response) => {
    usuariosController.deleteUsuario(req, res);
});

const RouterUsuarios = router as express.Router;
export default RouterUsuarios;
