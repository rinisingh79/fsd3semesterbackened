const test = require("node:test");
const assert = require("node:assert/strict");
const {
    getNextStudentId,
    parsePositiveId,
    validateStudentPayload,
} = require("../helpers");

test("getNextStudentId avoids collisions after deletion", () => {
    assert.equal(getNextStudentId([]), 1);
    assert.equal(getNextStudentId([{ id: 1 }, { id: 3 }]), 4);
    assert.equal(getNextStudentId([{ id: 5 }]), 6);
});

test("parsePositiveId accepts positive integers and rejects invalid inputs", () => {
    assert.equal(parsePositiveId("1"), 1);
    assert.equal(parsePositiveId(" 42 "), 42);
    assert.equal(parsePositiveId("0"), null);
    assert.equal(parsePositiveId("-3"), null);
    assert.equal(parsePositiveId("12abc"), null);
    assert.equal(parsePositiveId(null), null);
});

test("validateStudentPayload validates and trims fields", () => {
    const ok = validateStudentPayload({ name: "  Rini ", age: 20, course: " CSE " });
    assert.deepEqual(ok, {
        valid: true,
        value: { name: "Rini", age: 20, course: "CSE" },
    });

    assert.equal(validateStudentPayload(null).valid, false);
    assert.equal(validateStudentPayload({ name: "  ", age: 20, course: "CSE" }).valid, false);
    assert.equal(validateStudentPayload({ name: "Rini", age: 0, course: "CSE" }).valid, false);
    assert.equal(validateStudentPayload({ name: "Rini", age: 20.5, course: "CSE" }).valid, false);
    assert.equal(validateStudentPayload({ name: "Rini", age: 20, course: "" }).valid, false);
});
