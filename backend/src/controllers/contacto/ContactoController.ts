import type { Request, Response } from 'express';
import { ContactoModel } from '@/models/contacto/contactoModel';
import { ContactoService } from '@/services/contacto/contactoService';

export class ContactoController {
    private model = new ContactoModel();
    private service = new ContactoService();

    async getAllContacto(req: Request, res: Response) {
        try {
            const contacto = await this.model.getAllContacto();
            res.status(200).json({ data: contacto });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener mensajes' });
        }
    }

    async getContactoById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const contacto = await this.model.getContactoById(id);
            if (!contacto || (Array.isArray(contacto) && contacto.length === 0)) {
                return res.status(404).json({ error: 'Mensaje no encontrado' });
            }
            res.status(200).json({ data: contacto });
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener mensaje' });
        }
    }

    async createContacto(req: Request, res: Response) {
        try {
            const contacto = req.body;

            if (!contacto.nombre_completo || !contacto.email || !contacto.mensaje) {
                return res.status(400).json({ error: 'Faltan campos requeridos' });
            }

            const newContacto = await this.service.createContacto(contacto);
            res.status(201).json({ data: newContacto });
        } catch (error) {
            res.status(500).json({ error: 'Error al crear mensaje' });
        }
    }

    async deleteContacto(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.model.deleteContacto(id);
            res.status(200).json({ message: 'Mensaje eliminado exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar mensaje' });
        }
    }
}
