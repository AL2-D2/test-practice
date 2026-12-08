import { reverse } from "./string-reverse.js";

test(("reverses the given text"), () => {
    const input = "bar";
    const actual = reverse(input);
    const expected = "rab";

    expect(actual).toBe(expected);
});

test(("reverses the given text"), () => {
    const input = "delicate";
    const actual = reverse(input);
    const expected = "etaciled";

    expect(actual).toBe(expected);
});