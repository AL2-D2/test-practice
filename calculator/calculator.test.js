import { calculator } from "./calculator.js";

describe("calculator.add", () => {
    test("handle adding", () => {
        const a = 5;
        const b = 4;
        const current = calculator.add(a, b);
        const expected = 9;

        expect(current).toBe(expected);
    });

    test("handle decimals", () => {
        const a = 0.1;
        const b = 0.2;
        const current = calculator.add(a, b);
        const expected = 0.3;

        expect(current).toBeCloseTo(expected);
    });

    test("adds negative numbers", () => {
        const a = -0.1;
        const b = -0.2;
        const current = calculator.add(a, b);
        const expected = -0.3;

        expect(current).toBeCloseTo(expected);
    })
});

describe("calculator.subtract", () => {
    test("handles non-number elements", () => {
        const a = "I'm a string";
        const b = "Me too";
        const actual = calculator.subtract(a, b);
        const expected = "";

        expect(actual).toBe(expected);
    });

    test("subtracts two elements", () => {
        const a = 5;
        const b = 3;
        const actual = calculator.subtract(a, b);
        const expected = 2;

        expect(actual).toBe(expected);
    });
})

describe("calculator.divide", () => {
    test("divides", () => {
        const a = 6;
        const b = 2;
        const actual = calculator.divide(a, b);
        const expected = 3;

        expect(actual).toBe(expected);
    });

    test("handles zero", () => {
        const a = 7;
        const b = 0;
        expect(() => calculator.divide(a, b)).toThrow();
    });
})

describe("calculator.multiply", () => {
    test("multiplies", () => {
        const a = 5;
        const b = 5;
        const actual = calculator.multiply(a, b);
        const expected = 25;

        expect(actual).toBe(expected);
    });

    test("handles decimals", () => {
        const a = 0.1;
        const b = 24;
        const actual = calculator.multiply(a, b);
        const expected = 2.4;

        expect(actual).toBeCloseTo(expected);
    });
})