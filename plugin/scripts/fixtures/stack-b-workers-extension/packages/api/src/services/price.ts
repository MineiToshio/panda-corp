import { computeVerdict } from "@fx/shared/verdict";
import { createDb } from "../db/client";
import { getBookById } from "../queries/books";

/** Price view for one book, or null when the book is not tracked. */
export async function getPriceView(d1: D1Database, id: number) {
  const book = await getBookById(createDb(d1), id);
  if (!book) return null;
  return {
    id: book.id,
    title: book.title,
    priceMinor: book.priceMinor,
    verdict: computeVerdict(book.priceMinor),
  };
}
