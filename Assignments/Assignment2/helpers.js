/**
 * Pure helper functions for Assignment 2 Student REST API.
 */

function getNextStudentId(students) {
    if (!Array.isArray(students) || students.length === 0) {
        return 1;
    }
    return Math.max(...students.map((s) => Number(s.id) || 0)) + 1;
}

function parsePositiveId(rawId) {
    if (typeof rawId !== "string" && typeof rawId !== "number") {
        return null;
    }
    const str = String(rawId).trim();
    if (!/^\d+$/.test(str)) {
        return null;
    }
    const id = Number(str);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function validateStudentPayload(body) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return { valid: false, error: "Request body must be a JSON object." };
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const course = typeof body.course === "string" ? body.course.trim() : "";
    const age = Number(body.age);

    if (!name) {
        return { valid: false, error: "name is required and must be a non-empty string." };
    }
    if (!Number.isInteger(age) || age < 1 || age > 120) {
        return { valid: false, error: "age must be an integer between 1 and 120." };
    }
    if (!course) {
        return { valid: false, error: "course is required and must be a non-empty string." };
    }

    return { valid: true, value: { name, age, course } };
}

module.exports = {
    getNextStudentId,
    parsePositiveId,
    validateStudentPayload,
};
