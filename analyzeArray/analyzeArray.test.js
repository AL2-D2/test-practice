import { analyzeArray } from "./analyzeArray.js";

test("analyses", () => {
    const input = [1, 8, 3, 4, 2, 6];
    const expected = {
        average: 4,
        min: 1,
        max: 8,
        length: 6
    }
    const actual = analyzeArray(input);

    expect(actual).toStrictEqual(expected);
});