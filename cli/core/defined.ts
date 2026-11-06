export function defined<T>(value: T | null | undefined): NonNullable<T> {
  if (value === null || value === undefined) throw new Error("expected a value");
  return value;
}
