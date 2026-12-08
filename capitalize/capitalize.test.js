import { capitalizer } from "./capitalize.js";

test("capitalize the first letter of the input", () => {
    const input = "bar";
    const actual = capitalizer(input);
    const expected = "Bar";

    expect(actual).toBe(expected);
});

test("handles an empty string", () => {
    expect(capitalizer("")).toBe("");
});

test("handles non-string elements", () => {
    const input = 5;
    const actual = capitalizer(input);
    const expected = input;
    expect(actual).toBe(expected);
});