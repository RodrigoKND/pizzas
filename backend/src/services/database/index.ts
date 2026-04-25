import { MySqlService } from "@/services/database/mysql/MySqlService";
import { Database } from "@/services/database/Database";
import { DATABASE_CONFIG } from "@/config/database";

const mysqlService = new MySqlService({
  user: DATABASE_CONFIG.user!,
  password: DATABASE_CONFIG.password!,
  host: DATABASE_CONFIG.host!,
  database: DATABASE_CONFIG.database!,
  port: DATABASE_CONFIG.port!,
});

export const db = new Database(mysqlService);