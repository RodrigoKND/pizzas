import { CategoriasModel } from "@/models/categories/categoriesModel";
import { Categoria } from "@/types/categorias";
import { generateId } from "@/utils/generateId";

export class CategoriasService {
    private model = new CategoriasModel();

    async createCategoria(categoria: Omit<Categoria, 'id'>) {
        try {
            const categoriaId = generateId();
            
            const nuevaCategoria: Categoria = {
                id: categoriaId,
                ...categoria
            };
            
            return await this.model.createCategoria(nuevaCategoria);
        } catch (error) {
            throw new Error('Error al crear categoría');
        }
    }

    async getCategoriasNavbar() {
        try {
            return await this.model.getCategoriasNavbar();
        } catch (error) {
            throw new Error('Error al obtener categorías del navbar');
        }
    }
}
