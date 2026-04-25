import { db } from "@/services/database";
import { Contacto } from "@/types/contacto";

export class ContactoModel {
    async getAllContacto() {
        return await db.query({
            query: "SELECT * FROM contacto ORDER BY fecha_envio DESC"
        });
    }

    async getContactoById(id: string) {
        return await db.query({
            query: "SELECT * FROM contacto WHERE id = ?",
            values: [id]
        });
    }

    async createContacto(contacto: Contacto) {
        return await db.query({
            query: "INSERT INTO contacto (id, nombre_completo, email, mensaje) VALUES (?, ?, ?, ?)",
            values: [contacto.id, contacto.nombre_completo, contacto.email, contacto.mensaje]
        });
    }

    async deleteContacto(id: string) {
        return await db.query({
            query: "DELETE FROM contacto WHERE id = ?",
            values: [id]
        });
    }
}
