import { Query } from "@/types/database";

export abstract class AbstractDatabase {
    abstract open(): Promise<this | undefined>;
    abstract query(query: Query): Promise<any>;
}