export interface Usuario {
    id: string;
    nombre: string;
    email: string;
    password: string;
    rol: 'ADMIN' | 'CLIENTE';
    creado_en: Date;
}

export interface UsuarioLogin {
    email: string;
    password: string;
}

export interface UsuarioResponse extends Omit<Usuario, 'password'> {}
