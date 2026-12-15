const decimal = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;

// Work with magnitudes so halves round away from zero in either direction.
function fixed(numerator, denominator, negative) {
  const hundredths = (100n * numerator + denominator / 2n) / denominator;
  const sign = negative && hundredths !== 0n ? "-" : "";
  const fraction = String(hundredths % 100n).padStart(2, "0");
  return `${sign}${hundredths / 100n}.${fraction}`;
}

/** Format decimal text in metres for a fictional harbor. Never use for navigation. */
export function formatTide(text) {
  const input = typeof text === "string" ? text.trim() : "";
  if (input.length > 40 || !decimal.test(input)) {
    return "Enter a decimal height in metres.";
  }

  const negative = input.startsWith("-");
  const [whole, fraction = ""] = input.replace(/^[+-]/, "").split(".");
  const magnitude = BigInt(whole + fraction);
  const scale = 10n ** BigInt(fraction.length);

  // One foot is exactly 0.3048 m. Convert before rounding either unit.
  const metres = fixed(magnitude, scale, negative);
  const feet = fixed(magnitude * 1250n, scale * 381n, negative);
  return `${metres} m / ${feet} ft`;
}
