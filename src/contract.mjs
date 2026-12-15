/**
 * Lightweight API contract validator for automated QA regression gates.
 */

export function validateApiContract(payload, schema) {
  const errors = [];
  if (!payload || typeof payload !== "object") {
    return { valid: false, errors: ["Payload must be an object"] };
  }
  for (const [field, expectedType] of Object.entries(schema)) {
    if (!(field in payload)) {
      errors.push(`Missing required field: ${field}`);
      continue;
    }
    const actualType = Array.isArray(payload[field]) ? "array" : typeof payload[field];
    if (actualType !== expectedType) {
      errors.push(`Field ${field} expected ${expectedType}, got ${actualType}`);
    }
  }
  return { valid: errors.length === 0, errors };
}
