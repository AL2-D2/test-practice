import { capitalizer } from "./capitalize.js";

test("capitalize the first letter of the input", () => {
    var input = "bar";
    var actual = capitalizer(input);
    var expected = "Bar";

    expect(actual).toBe(expected);
});

test("handles an empty string", () => {
    expect(capitalizer("")).toBe("");
});

test("handles non-string elements", () => {
    var input = 5;
    var actual = capitalizer(input);
    var expected = input;
    expect(actual).toBe(expected);
});