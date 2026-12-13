
import { describe, it, expect } from "vitest";
import { calculateMeterlineDiscount } from "./meterlineDiscount";

describe("Meterline discount calculator", () => {
  it("applies a 20% discount correctly", () => {
    const result = calculateMeterlineDiscount(1000);

    expect(result.monthlyDiscount).toBe(200);
    expect(result.discountedMonthlyCost).toBe(800);
    expect(result.annualSavings).toBe(2400);
    expect(result.annualCost).toBe(9600);
  });

  it("supports a zero discount", () => {
    const result = calculateMeterlineDiscount(1000, 0);

    expect(result.monthlyDiscount).toBe(0);
    expect(result.discountedMonthlyCost).toBe(1000);
  });

  it("supports a 100% discount", () => {
    const result = calculateMeterlineDiscount(1000, 100);

    expect(result.monthlyDiscount).toBe(1000);
    expect(result.discountedMonthlyCost).toBe(0);
  });

  it("rejects negative monthly costs", () => {
    expect(() => calculateMeterlineDiscount(-100)).toThrow();
  });

  it("rejects invalid discount percentages", () => {
    expect(() => calculateMeterlineDiscount(1000, 120)).toThrow();
  });
});
