import { describe, expect, it } from "vitest";
import { greet } from "./index.ts";

// Example: Testing a simple function

describe("greet function", () => {
  it("should return a greeting message", () => {
    const result = greet("World");
    expect(result).toBe("Hello, World!");
  });

  it("should handle different names", () => {
    expect(greet("Alice")).toBe("Hello, Alice!");
    expect(greet("Bob")).toBe("Hello, Bob!");
  });

  it("should work with empty string", () => {
    expect(greet("")).toBe("Hello, !");
  });
});

// Example: Testing with different assertion styles
describe("assertion examples", () => {
  it("demonstrates equality assertions", () => {
    expect(2 + 2).toBe(4);
    expect({ name: "test" }).toEqual({ name: "test" });
    expect([1, 2, 3]).toHaveLength(3);
  });

  it("demonstrates truthiness assertions", () => {
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
  });

  it("demonstrates string assertions", () => {
    expect("Hello World").toContain("World");
    expect("test@example.com").toMatch(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/);
  });

  it("demonstrates number assertions", () => {
    expect(10).toBeGreaterThan(5);
    expect(5).toBeLessThan(10);
    expect(0.1 + 0.2).toBeCloseTo(0.3);
  });

  it("demonstrates array and object assertions", () => {
    const arr = [1, 2, 3, 4, 5];
    expect(arr).toContain(3);
    expect(arr).toHaveLength(5);

    const obj = { name: "John", age: 30 };
    expect(obj).toHaveProperty("name");
    expect(obj).toMatchObject({ name: "John" });
  });
});

// Example: Testing async functions
function fetchData(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("data"), 100);
  });
}

describe("async operations", () => {
  it("should handle promises", async () => {
    const data = await fetchData();
    expect(data).toBe("data");
  });

  it("should handle async/await", async () => {
    await expect(fetchData()).resolves.toBe("data");
  });
});

// Example: In-source testing (if using import.meta.vitest)
// This allows you to write tests next to your implementation code

// Uncomment to use in-source testing:
// if (import.meta.vitest) {
//   const { describe, it, expect } = import.meta.vitest;
//
//   describe("in-source test example", () => {
//     it("should test implementation in same file", () => {
//       expect(greet("Vitest")).toBe("Hello, Vitest!");
//     });
//   });
// }
