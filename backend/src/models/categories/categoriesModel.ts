import { db } from "@/services/database";
import { Categoria } from "@/types/categorias";

export class CategoriasModel {
    async getAllCategorias(){
        return await db.query({
            query: "SELECT * FROM categorias",
        });
    }

    async getCategoriasNavbar(){
        return await db.query({
            query: "SELECT * FROM categorias WHERE visible_navbar = TRUE",
        });
    }

    async getCategoriaById(id: string){
        return await db.query({
            query: "SELECT * FROM categorias WHERE id = ?",
            values: [id],
        });
    }

    async createCategoria(categoria: Categoria){
        return await db.query({
            query: "INSERT INTO categorias (id, nombre, visible_navbar) VALUES (?, ?, ?)",
            values: [categoria.id, categoria.nombre, categoria.visible_navbar],
        });
    }

    async updateCategoria(id: string, categoria: Partial<Categoria>){
        const fields: string[] = [];
        const values: any[] = [];

        if (categoria.nombre) {
            fields.push("nombre = ?");
            values.push(categoria.nombre);
        }
        if (categoria.visible_navbar !== undefined) {
            fields.push("visible_navbar = ?");
            values.push(categoria.visible_navbar);
        }

        values.push(id);

        return await db.query({
            query: `UPDATE categorias SET ${fields.join(", ")} WHERE id = ?`,
            values
        });
    }

    async deleteCategoria(id: string){
        return await db.query({
            query: "DELETE FROM categorias WHERE id = ?",
            values: [id],
        });
    }
}

// Alias para compatibilidad
export class CategoriesModel extends CategoriasModel {}