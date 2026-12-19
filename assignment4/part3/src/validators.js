// Small helpers shared by the routes

// "5" → 5; "abc", "0", "-1", "1.5" → null
function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function isNonEmptyString(value) {
    return typeof value === "string" && value.trim() !== "";
}

// A price: a number ≥ 0 with at most 2 decimal places (fits DECIMAL(10, 2))
function isValidPrice(value) {
    return (
        typeof value === "number" &&
        Number.isFinite(value) &&
        value >= 0 &&
        value < 1e8 &&
        // tolerance, because 15.07 * 100 is 1507.0000000000002 in floating point
        Math.abs(Math.round(value * 100) - value * 100) < 1e-6
    );
}

function isNonNegativeInt(value) {
    return Number.isInteger(value) && value >= 0;
}

function isPositiveInt(value) {
    return Number.isInteger(value) && value > 0;
}

// "YYYY-MM-DD" and a real calendar date ("2025-02-30" is rejected)
function isValidDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

// Digits with an optional leading +, at most 15 characters (fits VARCHAR(15))
function isValidPhone(value) {
    return typeof value === "string" && /^\+?\d{6,14}$/.test(value);
}

module.exports = {
    parseId,
    isNonEmptyString,
    isValidPrice,
    isNonNegativeInt,
    isPositiveInt,
    isValidDate,
    isValidPhone,
};
