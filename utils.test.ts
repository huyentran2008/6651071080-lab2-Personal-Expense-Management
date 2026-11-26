import { describe, expect, it, vi } from "vitest";
import { debounce, formatCurrency, truncateText, validateEmail } from "./utils";

describe("utils", () => {
  it("formats VND currency", () => {
    expect(formatCurrency(1000)).toContain("1.000");
  });

  it("keeps short text unchanged", () => {
    expect(truncateText("Xin chao", 10)).toBe("Xin chao");
  });

  it("truncates long text", () => {
    expect(truncateText("Xin chao cac ban", 8)).toBe("Xin chao...");
  });

  it("accepts a valid email", () => {
    expect(validateEmail("test@example.com")).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(validateEmail("test-example")).toBe(false);
  });

  it("debounces repeated calls", () => {
    vi.useFakeTimers();
    const callback = vi.fn();
    const run = debounce(callback, 300);
    run("a");
    run("b");
    vi.advanceTimersByTime(300);
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith("b");
    vi.useRealTimers();
  });

  it("returns zero-length text unchanged", () => {
    expect(truncateText("", 5)).toBe("");
  });
});