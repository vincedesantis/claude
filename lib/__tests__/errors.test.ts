import { describe, it, expect } from "vitest";
import { errorMessage } from "../errors";

// Regression test: a Supabase/Postgrest error thrown via `if (error) throw
// error` is a plain object with a .message string, not an Error instance —
// String() on one of those produces the useless "[object Object]", which is
// exactly what showed up in a production failure-alert email instead of the
// actual problem.
describe("errorMessage", () => {
  it("extracts .message from a real Error instance", () => {
    expect(errorMessage(new Error("boom"))).toBe("boom");
  });

  it("extracts .message from a plain object with a string message (e.g. PostgrestError)", () => {
    expect(errorMessage({ message: "relation does not exist", code: "42P01" })).toBe(
      "relation does not exist",
    );
  });

  it("falls back to String() when there's no usable message field", () => {
    expect(errorMessage("just a string")).toBe("just a string");
    expect(errorMessage(42)).toBe("42");
  });

  it("falls back to String() for null/undefined", () => {
    expect(errorMessage(null)).toBe("null");
    expect(errorMessage(undefined)).toBe("undefined");
  });

  it("ignores a non-string .message field and falls back to String()", () => {
    const weird = { message: 12345 };
    expect(errorMessage(weird)).toBe(String(weird));
  });
});
