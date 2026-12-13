
export interface MeterlineDiscountResult {
  originalMonthlyCost: number;
  discountPercentage: number;
  monthlyDiscount: number;
  discountedMonthlyCost: number;
  annualSavings: number;
  annualCost: number;
}

export function calculateMeterlineDiscount(
  optimizedMonthlyCost: number,
  discountPercentage = 20
): MeterlineDiscountResult {
  if (
    !Number.isFinite(optimizedMonthlyCost) ||
    optimizedMonthlyCost < 0
  ) {
    throw new Error("Monthly cost must be a valid non-negative number.");
  }

  if (
    !Number.isFinite(discountPercentage) ||
    discountPercentage < 0 ||
    discountPercentage > 100
  ) {
    throw new Error("Discount must be between 0 and 100.");
  }

  const monthlyDiscount =
    optimizedMonthlyCost * (discountPercentage / 100);

  const discountedMonthlyCost =
    optimizedMonthlyCost - monthlyDiscount;

  return {
    originalMonthlyCost: optimizedMonthlyCost,
    discountPercentage,
    monthlyDiscount,
    discountedMonthlyCost,
    annualSavings: monthlyDiscount * 12,
    annualCost: discountedMonthlyCost * 12,
  };
}
