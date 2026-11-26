import Row from './Row';

function GameBoard({ guesses, currentGuess }) {
    return (
        <div className="game-board">
            {Array.from({ length: 6 }).map((_, index) => {
                const submittedGuess = guesses[index];

                let guess = '';
                let result = [];

                if (submittedGuess) {
                    guess = submittedGuess.word;
                    result = submittedGuess.result;
                } else if (index === guesses.length) {
                    guess = currentGuess;
                }

                return (
                    <Row
                        key={index}
                        guess={guess}
                        result={result}
                    />
                );
            })}
        </div>
    );
}

export default GameBoard;
