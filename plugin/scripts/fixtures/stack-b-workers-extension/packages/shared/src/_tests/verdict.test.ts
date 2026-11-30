import { describe, expect, test } from "vitest";
import { computeVerdict } from "../verdict";

describe("computeVerdict", () => {
  test("classifies by threshold", () => {
    expect(computeVerdict(999)).toBe("good");
    expect(computeVerdict(1000)).toBe("normal");
    expect(computeVerdict(5000)).toBe("expensive");
  });
});
