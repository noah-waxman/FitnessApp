export function stringToInt(input: string): number | null {
  const trimmed = input.trim();

  // Only allow an optional sign followed by digits
  if (!/^[+-]?\d+$/.test(trimmed)) {
    return null;
  }

  const value = Number(trimmed);

  // Guard against values too large to represent exactly
  if (!Number.isSafeInteger(value)) {
    return null;
  }

  return value;
}
