export function caesarCipher(text, key) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const textArray = text.split("");
    let cipherText = "";

    for (const letter of textArray) {
        let alphabetPlaceNumber = alphabet.indexOf(letter.toLowerCase());
        let cipherLetter = alphabet.at(alphabetPlaceNumber + key);

        if (alphabetPlaceNumber === -1) {
            cipherLetter = letter; // if the letter is not an alphabetic character like: (!, %, ?), it is assigned to the cipherLetter immediately.
        }

        if (letter === letter.toUpperCase() && alphabet.includes(letter.toLowerCase())) {
            alphabetPlaceNumber = alphabet.indexOf(letter.toLowerCase());
            cipherLetter = alphabet.at(alphabetPlaceNumber + key).toUpperCase();
        }

        cipherText += cipherLetter;
    }
    return cipherText;
}