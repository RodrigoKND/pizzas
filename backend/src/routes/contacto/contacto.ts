import express from 'express';
import type { Request, Response } from 'express';
import { ContactoController } from '@/controllers/contacto/ContactoController';

const router = express.Router();
const contactoController = new ContactoController();

// Obtener todos los mensajes de contacto
router.get('/contactos', (req: Request, res: Response) => {
    contactoController.getAllContacto(req, res);
});

// Obtener mensaje por ID
router.get('/contactos/:id', (req: Request, res: Response) => {
    contactoController.getContactoById(req, res);
});

// Crear mensaje de contacto
router.post('/contactos', (req: Request, res: Response) => {
    contactoController.createContacto(req, res);
});

// Eliminar mensaje de contacto
router.delete('/contactos/:id', (req: Request, res: Response) => {
    contactoController.deleteContacto(req, res);
});

const RouterContacto = router as express.Router;
export default RouterContacto;
