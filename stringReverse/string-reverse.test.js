import { reverse } from "./string-reverse.js";

test(("reverses the given text"), () => {
    var input = "bar";
    var actual = reverse(input);
    var expected = "rab";

    expect(actual).toBe(expected);
});

test(("reverses the given text"), () => {
    var input = "delicate";
    var actual = reverse(input);
    var expected = "etaciled";

    expect(actual).toBe(expected);
});