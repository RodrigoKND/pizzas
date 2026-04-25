import { Database, Query } from '@/types/database';
import mysql from 'mysql2/promise';
import { AbstractDatabase } from '@/services/database/abstract/database';

export class MySqlService extends AbstractDatabase {
    private connection: mysql.Connection | null = null;

    constructor(protected config: Database) {
        super();
    }

    async open() {
        try {
            this.connection = await mysql.createPool(this.config);
            console.log('Conectado a la base de datos');
            return this;
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(
                    'Error al conectar a la base de datos: ' + error.message,
                );
            }
        }
    }

    private async getConnection() {
        if (!this.connection) {
            throw new Error('La conexión no está abierta');
        }

        return this.connection;
    }

    async query(query: Query) {
        const conn = await this.getConnection();
        try {
            await conn.beginTransaction();
            if (!query.values) {
                const [rows] = await conn.execute(query.query);
                await conn.commit();
                return rows;
            }

            const [rows] = await conn.execute(query.query, query.values);
            await conn.commit();
            return rows;

        } catch (error) {
            if (error instanceof Error) {
                await conn.rollback();
                throw new Error(
                    'Error al ejecutar la consulta: ' + error.message,
                );
            }
        }
    }
}
