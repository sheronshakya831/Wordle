export function checkGuess(guess, answer) {
    const result = Array(5).fill('absent');
    const remainingLetters = answer.split('');
    const letters = guess.split('');

    // Check letters in the correct position
    letters.forEach((letter, index) => {
        if (letter === remainingLetters[index]) {
            result[index] = 'correct';
            remainingLetters[index] = null;
            letters[index] = null;
        }
    });

    // Check letters in the wrong position
    letters.forEach((letter, index) => {
        if (letter !== null) {
            const foundIndex = remainingLetters.indexOf(letter);

            if (foundIndex !== -1) {
                result[index] = 'present';
                remainingLetters[foundIndex] = null;
            }
        }
    });

    return result;
}
