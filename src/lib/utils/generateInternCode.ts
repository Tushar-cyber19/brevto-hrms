const ALPHANUM = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCodeSegment(length: number) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += ALPHANUM[Math.floor(Math.random() * ALPHANUM.length)];
  }
  return out;
}

/**
 * Generate a unique-ish intern_code.
 * - Length/format can be adjusted to match DB expectations.
 */
export function generateInternCode(prefix: "emp" | "int" = "int"): string {
  const date = new Date();

  const y = date.getFullYear().toString();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${prefix}-${y}${m}${d}-${randomCodeSegment(6)}`;
}





