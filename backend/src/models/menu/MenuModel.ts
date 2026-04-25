import { db } from "@/services/database";
import { Menu } from "@/types/menu";

export class MenuModel {
    async getAllMenu(){
        return await db.query({
            query: "SELECT * FROM menu",
        });
    }

    async getMenuById(id: string){
        return await db.query({
            query: "SELECT * FROM menu WHERE id = ?",
            values: [id],
        });
    }

    async getMenuActivo(){
        return await db.query({
            query: "SELECT * FROM menu WHERE activo = TRUE",
        });
    }

    async createMenu(menu: Menu){
        return await db.query({
            query: "INSERT INTO menu (id, nombre, descripcion, activo) VALUES (?, ?, ?, ?)",
            values: [menu.id, menu.nombre, menu.descripcion, menu.activo],
        });
    }

    async updateMenu(id: string, menu: Partial<Menu>){
        const fields: string[] = [];
        const values: any[] = [];

        if (menu.nombre) {
            fields.push("nombre = ?");
            values.push(menu.nombre);
        }
        if (menu.descripcion) {
            fields.push("descripcion = ?");
            values.push(menu.descripcion);
        }
        if (menu.activo !== undefined) {
            fields.push("activo = ?");
            values.push(menu.activo);
        }

        values.push(id);

        return await db.query({
            query: `UPDATE menu SET ${fields.join(", ")} WHERE id = ?`,
            values
        });
    }

    async deleteMenu(id: string){
        return await db.query({
            query: "DELETE FROM menu WHERE id = ?",
            values: [id],
        });
    }
}