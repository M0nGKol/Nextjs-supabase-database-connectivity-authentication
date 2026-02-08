import { integer, pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  authUserId: uuid("auth_user_id").unique(), 
  name: varchar({ length: 255 }),
  age: integer(),
  email: varchar({ length: 255 }).notNull().unique(),
});