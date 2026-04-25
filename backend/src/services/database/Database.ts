import { AbstractDatabase } from "@/services/database/abstract/database";
import { Query } from "@/types/database";

export class Database {
    constructor(private service: AbstractDatabase){}
    
    open(){
        return this.service.open();
    }

    query(query:Query){
        return this.service.query(query);
    }

    close(){
        return this.service.close();
    }
}