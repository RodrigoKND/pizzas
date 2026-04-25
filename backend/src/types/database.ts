export interface Database {
    database: string
    port: number,
    host: string,
    user: string,
    password: string,
}

export interface Query {
    query: string;
    values?: (string | number | boolean)[];
}
