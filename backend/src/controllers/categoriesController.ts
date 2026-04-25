import { CategoriesModel } from "@/models/categories/categoriesModel";

export class CategoriesController {
    private categoriesController: CategoriesModel;
    constructor(){
        this.categoriesController = new CategoriesModel();
    }
    
    async getAllCategories(){
        return await this.categoriesController.getAllCategories();
    }

    async getCategoriesById(id: string){
        return await this.categoriesController.getCategoriesById(id);
    }

    async createCategories(categories: any){
        return await this.categoriesController.createCategories(categories);
    }

    async updateCategories(categories: any){
        return await this.categoriesController.updateCategories(categories);
    }

    async deleteCategories(id: string){
        return await this.categoriesController.deleteCategories(id);
    }
}