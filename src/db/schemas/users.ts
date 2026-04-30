import { mysqlTable, serial, varchar, datetime } from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  token: varchar("token", { length: 255 }),
  createdAt: datetime("createdAt", { mode: 'date', fsp: 0 }).default(sql`CURRENT_TIMESTAMP`),
  updatedAt: datetime("updatedAt", { mode: 'date', fsp: 0 }).default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`),
});
