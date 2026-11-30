import { eq } from "drizzle-orm";
import type { Db } from "../db/client";
import { books } from "../db/schema";

/** Reads one book by id, or undefined when it is not tracked. */
export async function getBookById(db: Db, id: number) {
  return db.select().from(books).where(eq(books.id, id)).get();
}

/** Inserts one tracked book. */
export async function createBook(db: Db, book: typeof books.$inferInsert) {
  await db.insert(books).values(book).run();
}
