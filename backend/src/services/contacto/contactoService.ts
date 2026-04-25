import { ContactoModel } from "@/models/contacto/contactoModel";
import { Contacto } from "@/types/contacto";
import { generateId } from "@/utils/generateId";

export class ContactoService {
    private model = new ContactoModel();

    async createContacto(contacto: Omit<Contacto, 'id' | 'fecha_envio'>) {
        try {
            const contactoId = generateId();
            
            const nuevoContacto: Contacto = {
                id: contactoId,
                ...contacto,
                fecha_envio: new Date()
            };
            
            return await this.model.createContacto(nuevoContacto);
        } catch (error) {
            throw new Error('Error al crear mensaje de contacto');
        }
    }
}
