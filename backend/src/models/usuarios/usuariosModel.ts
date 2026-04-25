import { db } from "@/services/database";
import { Usuario, UsuarioLogin } from "@/types/usuarios";

export class UsuariosModel {
    async getAllUsuarios() {
        return await db.query({
            query: "SELECT id, nombre, email, rol, creado_en FROM usuarios"
        });
    }

    async getUsuarioById(id: string) {
        return await db.query({
            query: "SELECT id, nombre, email, rol, creado_en FROM usuarios WHERE id = ?",
            values: [id]
        });
    }

    async getUsuarioByEmail(email: string) {
        return await db.query({
            query: "SELECT * FROM usuarios WHERE email = ?",
            values: [email]
        });
    }

    async createUsuario(usuario: Usuario) {
        return await db.query({
            query: "INSERT INTO usuarios (id, nombre, email, password, rol) VALUES (?, ?, ?, ?, ?)",
            values: [usuario.id, usuario.nombre, usuario.email, usuario.password, usuario.rol || 'CLIENTE']
        });
    }

    async updateUsuario(id: string, usuario: Partial<Usuario>) {
        const fields: string[] = [];
        const values: any[] = [];

        if (usuario.nombre) {
            fields.push("nombre = ?");
            values.push(usuario.nombre);
        }
        if (usuario.email) {
            fields.push("email = ?");
            values.push(usuario.email);
        }
        if (usuario.rol) {
            fields.push("rol = ?");
            values.push(usuario.rol);
        }

        values.push(id);

        return await db.query({
            query: `UPDATE usuarios SET ${fields.join(", ")} WHERE id = ?`,
            values
        });
    }

    async deleteUsuario(id: string) {
        return await db.query({
            query: "DELETE FROM usuarios WHERE id = ?",
            values: [id]
        });
    }
}
