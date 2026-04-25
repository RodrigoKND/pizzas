import type { Request, Response } from 'express';
import { UsuariosModel } from '@/models/usuarios/usuariosModel';
import { UsuariosService } from '@/services/usuarios/usuariosService';

export class UsuariosController {
    private model = new UsuariosModel();
    private service = new UsuariosService();

    async getAllUsuarios(req: Request, res: Response) {
        try {
            const usuarios = await this.model.getAllUsuarios();
            res.status(200).json({ data: usuarios });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener usuarios' });
        }
    }

    async getUsuarioById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const usuario = await this.model.getUsuarioById(id.toString());
            if (!usuario || (Array.isArray(usuario) && usuario.length === 0)) {
                return res.status(404).json({ error: 'Usuario no encontrado' });
            }
            res.status(200).json({ data: usuario });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener usuario' });
        }
    }

    async createUsuario(req: Request, res: Response) {
        try {
            const usuario = req.body;

            if (!usuario.nombre || !usuario.email || !usuario.password) {
                return res.status(400).json({ error: 'Faltan campos requeridos' });
            }

            const newUsuario = await this.service.createUsuario(usuario);
            res.status(201).json({ data: newUsuario });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear usuario' });
        }
    }

    async updateUsuario(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const usuario = req.body;

            const updated = await this.model.updateUsuario(id.toString(), usuario);
            res.status(200).json({ data: updated });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar usuario' });
        }
    }

    async deleteUsuario(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.model.deleteUsuario(id.toString());
            res.status(200).json({ message: 'Usuario eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar usuario' });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ error: 'Email y contraseña requeridos' });
            }

            const usuario = await this.service.autenticar({ email, password });
            res.status(200).json({ data: usuario });
        } catch (error: any) {
            res.status(401).json({ error: error.message || 'Error en autenticación' });
        }
    }
}
