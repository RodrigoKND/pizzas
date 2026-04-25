import { UsuariosModel } from "@/models/usuarios/usuariosModel";
import { Usuario, UsuarioLogin, UsuarioResponse } from "@/types/usuarios";
import { generateId } from "@/utils/generateId";

export class UsuariosService {
    private model = new UsuariosModel();

    async createUsuario(usuario: Omit<Usuario, 'id' | 'creado_en'>) {
        try {
            const usuarioId = generateId();
            
            const nuevoUsuario: Usuario = {
                id: usuarioId,
                ...usuario,
                creado_en: new Date()
            };
            
            return await this.model.createUsuario(nuevoUsuario);
        } catch (error) {
            throw new Error('Error al crear usuario');
        }
    }

    async autenticar(login: UsuarioLogin) {
        try {
            const usuario = await this.model.getUsuarioByEmail(login.email) as any[];
            
            if (usuario.length === 0) {
                throw new Error('Usuario no encontrado');
            }

            const user = usuario[0];
            
            // TODO: En producción, usar bcrypt para validar contraseña
            if (user.password !== login.password) {
                throw new Error('Contraseña incorrecta');
            }

            const { password, ...usuarioResponse } = user;
            return usuarioResponse;
        } catch (error) {
            throw error;
        }
    }
}
