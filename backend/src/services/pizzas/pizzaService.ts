import { CategoriasModel } from "@/models/categories/categoriesModel";
import { MenuModel } from "@/models/menu/MenuModel";
import { PizzasModel } from "@/models/pizzas/pizzasModel";
import { Producto } from "@/types/pizzas";
import { generateId } from "@/utils/generateId";

export class PizzaService {
    async createPizzas(producto: Omit<Producto, 'id' | 'creado_en'>) {
        try {
            const productoId = generateId();
            
            const nuevoProducto: Producto = {
                id: productoId,
                ...producto,
                creado_en: new Date()
            };
            
            return await new PizzasModel().createPizzas(nuevoProducto);
        } catch (error) {
            throw new Error('Error al crear un producto');
        }
    }
};