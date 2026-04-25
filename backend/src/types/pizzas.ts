// Productos (Pizzas, Bebidas, etc)
export interface Producto {
    id: string;
    menu_id: string;
    categoria_id: string;
    nombre: string;
    descripcion: string;
    caracteristicas: string;
    imagen_url: string;
    tipo_producto: 'PIZZA' | 'BEBIDA' | 'JUGO' | 'COMBO';
    publicado_por: string;
    creado_en: Date;
}

// Tamaños
export interface Tamano {
    id: string;
    nombre: string;
}

// Producto Tamaños (relación)
export interface ProductoTamano {
    id: string;
    producto_id: string;
    tamano_id: string;
    precio: number;
}

// Legacy alias
export interface Pizzas extends Producto {}