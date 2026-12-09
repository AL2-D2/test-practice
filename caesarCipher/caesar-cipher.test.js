import { caesarCipher } from "./caesar-cipher.js";

test("ciphers", () => {
    const input = {
        text: "gfd",
        key: 4
    };
    const expected = "kjh";
    const actual = caesarCipher(input.text, input.key);

    expect(actual).toBe(expected);
});

test("uppercase preservation", () => {
    const input = {
        text: "aDAFmcvS",
        key: 3
    };
    const expected = "dGDIpfyV";
    const actual = caesarCipher(input.text, input.key);

    expect(actual).toBe(expected);
});

test("preserves punctuation, spaces and etc.", () => {
    const input = {
        text: "Hello, Forld!",
        key: 5
    };
    const expected = "Mjqqt, Ktwqi!";
    const actual = caesarCipher(input.text, input.key);

    expect(actual).toBe(expected);
});

test("wrapping from 'z' to 'a'", () => {

    const input = {
        text: "gdd, FDsaf!",
        key: 1421
    };
    const expected = "xuu, WUjrw!";
    const actual = caesarCipher(input.text, input.key);

    expect(actual).toBe(expected);
});