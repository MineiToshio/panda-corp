import { expect, test } from "vitest";
import { bookIdFromPath } from "../bookId";

test("reads the product id from the path", () => {
  expect(bookIdFromPath("/libro-mar/p/7")).toBe(7);
  expect(bookIdFromPath("/libro-mar")).toBeNull();
});
