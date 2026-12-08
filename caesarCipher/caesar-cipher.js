export function caesarCipher(text, key) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const textArray = text.split("");
    let cipherText = "";

    for (let letter of textArray) {
        if (letter == letter.toUpperCase()) {
            letter = letter.toLowerCase();
            const alphabetPlaceNumber = alphabet.indexOf(letter);
            const cipherEqualLetter = alphabet.at(alphabetPlaceNumber + key).toUpperCase();

            cipherText += cipherEqualLetter;
        }
        else {
            const alphabetPlaceNumber = alphabet.indexOf(letter);
            const cipherEqualLetter = alphabet.at(alphabetPlaceNumber + key);
            cipherText += cipherEqualLetter;
        }
    }
    return cipherText;
}

