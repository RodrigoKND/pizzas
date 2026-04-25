import { MenuModel } from "@/models/menu/MenuModel";
import { Menu } from "@/types/menu";
import { generateId } from "@/utils/generateId";

export class MenuService {
    private model = new MenuModel();

    async createMenu(menu: Omit<Menu, 'id'>) {
        try {
            const menuId = generateId();
            
            const nuevoMenu: Menu = {
                id: menuId,
                ...menu
            };
            
            return await this.model.createMenu(nuevoMenu);
        } catch (error) {
            throw new Error('Error al crear menú');
        }
    }

    async getMenuActivo() {
        try {
            return await this.model.getMenuActivo();
        } catch (error) {
            throw new Error('Error al obtener menú activo');
        }
    }
}
