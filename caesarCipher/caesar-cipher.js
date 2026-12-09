export function caesarCipher(text, key) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const textArray = text.split("");
    let cipherText = "";

    for (const letter of textArray) {
        let alphabetPlaceNumber = alphabet.indexOf(letter.toLowerCase());
        let cipherEqualLetter = alphabet.at(alphabetPlaceNumber + key);

        if (alphabetPlaceNumber === -1) {
            cipherEqualLetter = letter;
            cipherText += cipherEqualLetter;
            continue;
        }

        if (letter === letter.toUpperCase()) {
            alphabetPlaceNumber = alphabet.indexOf(letter.toLowerCase());
            cipherEqualLetter = alphabet.at(alphabetPlaceNumber + key).toUpperCase();
        }

        cipherText += cipherEqualLetter;
    }
    return cipherText;
}