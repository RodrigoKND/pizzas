import { db } from "@/services/database";
import { Producto } from "@/types/pizzas";

export class PizzasModel {
    async getAllPizzas(){
        return await db.query({
            query: "SELECT * FROM productos",
        });
    }

    async getPizzasById(id: string){
        return await db.query({
            query: "SELECT * FROM productos WHERE id = ?",
            values: [id],
        });
    }

    async getProductosByCategoria(categoriaId: string){
        return await db.query({
            query: "SELECT * FROM productos WHERE categoria_id = ?",
            values: [categoriaId],
        });
    }

    async getProductosByMenu(menuId: string){
        return await db.query({
            query: "SELECT * FROM productos WHERE menu_id = ?",
            values: [menuId],
        });
    }

    async createPizzas(producto: Producto) {
        return await db.query({
            query: "INSERT INTO productos (id, menu_id, categoria_id, nombre, descripcion, caracteristicas, imagen_url, tipo_producto, publicado_por) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            values: [producto.id, producto.menu_id, producto.categoria_id, producto.nombre, producto.descripcion, producto.caracteristicas, producto.imagen_url, producto.tipo_producto, producto.publicado_por],
        });
    }

    async updatePizzas(id: string, producto: Partial<Producto>){
        const fields: string[] = [];
        const values: any[] = [];

        if (producto.nombre) {
            fields.push("nombre = ?");
            values.push(producto.nombre);
        }
        if (producto.descripcion) {
            fields.push("descripcion = ?");
            values.push(producto.descripcion);
        }
        if (producto.caracteristicas) {
            fields.push("caracteristicas = ?");
            values.push(producto.caracteristicas);
        }
        if (producto.imagen_url) {
            fields.push("imagen_url = ?");
            values.push(producto.imagen_url);
        }
        if (producto.tipo_producto) {
            fields.push("tipo_producto = ?");
            values.push(producto.tipo_producto);
        }

        values.push(id);

        return await db.query({
            query: `UPDATE productos SET ${fields.join(", ")} WHERE id = ?`,
            values,
        });
    }

    async deletePizzas(id: string){
        return await db.query({
            query: "DELETE FROM productos WHERE id = ?",
            values: [id],
        });
    }
}