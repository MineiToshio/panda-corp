import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/** One tracked book and its last seen price, in integer minor units. */
export const books = sqliteTable("books", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  priceMinor: integer("price_minor").notNull(),
  country: text("country").notNull().default("CL"),
});
