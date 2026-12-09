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

        let iterationNumber = 0;
        while (cipherLetter === undefined) {

            while (key > alphabet.length) { // reducing the key number until it is lower than alphabet.length to make it exceed and go over all of the alphabet ONLY one time.
                key -= alphabet.length;
            }

            for (let i = 0; i < alphabet.length; i++) {
                if (alphabet[i] === alphabet[-1]) {
                    i = alphabet.length; // works as a 'break' statement, it is because it would break the while loop if it was a 'break'.
                }
                iterationNumber++;
            }

            key -= iterationNumber;
            cipherLetter = alphabet.at(alphabetPlaceNumber + key);
        }

        if (letter === letter.toUpperCase() && alphabet.includes(letter.toLowerCase())) {
            alphabetPlaceNumber = alphabet.indexOf(letter.toLowerCase());
            cipherLetter = alphabet.at(alphabetPlaceNumber + key).toUpperCase();
        }

        cipherText += cipherLetter;
    }
    return cipherText;
}