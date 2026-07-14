
export function isString(text: unknown): text is string {
  return typeof text === "string" || text instanceof String;
}

export function parseString(text: unknown, fieldName = "text"): string {
  if (!text || !isString(text)) {
    throw new Error(`Incorrect or missing ${fieldName}.`);
  }

  return text;
}

export function parseValidString<V extends string[], R extends V[number]>(
  text: unknown,
  validArray: V,
  fieldName = "text",
): R {
  if (!text || !isString(text)) {
    throw new Error(`Incorrect or missing ${fieldName}.`);
  }
  if (!validArray.includes(text)) {
    throw new Error(`Invalid value of ${fieldName}.`);
  }
  return text as R;
}

export function safeParseInteger(number: unknown) {
  if (typeof number === "number") return number;
  if (!number || typeof number !== "string") {
    return 0
  }
  const parseResult = Number.parseInt(number);
  if (!Number.isFinite(parseResult)) {
    return 0
  }
  return parseResult;
}

export function parseInteger(number: unknown, fieldName = "number"): number {
  if (typeof number === "number") return number;
  if (!number || typeof number !== "string") {
    throw new Error(
      `${fieldName} is empty or is not a type that can be converted`,
    );
  }
  const parseResult = Number.parseInt(number);
  if (!Number.isFinite(parseResult)) {
    throw new Error(`Cannot parse ${fieldName} into integer`);
  }
  return parseResult;
}

export function safeParseBoolean(boolean: unknown): boolean {
  if (typeof boolean === "boolean") {
    return boolean;
  }
  if (typeof boolean === "string" && boolean.toLocaleLowerCase() === "true") {
    return true;
  }
  if (typeof boolean === "number" && boolean === 1) {
    return true;
  }
  return false;
}

export function isNotEmpty<T>(value: T | null): value is T {
  return (
    value === undefined ||
    value === null ||
    value === "" ||
    (Array.isArray(value) && value.length === 0) ||
    (typeof value === "object" &&
      value !== null &&
      Object.keys(value).length === 0)
  );
}

export function safeParseDateString(value: unknown) {
  if (typeof value === "string" || typeof value === "number" || value instanceof Date) {
    const date = new Date(value)
    if (!Number.isNaN(date.getTime())) {
      return date
    }
  }
  return new Date()
}