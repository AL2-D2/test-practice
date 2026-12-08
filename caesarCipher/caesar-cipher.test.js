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