
import { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard';
import Keyboard from './components/Keyboard';
import { checkGuess } from './utils/gameUtils';
import './App.css';

function App() {
    const [answer, setAnswer] = useState('BAKER');

    const [guesses, setGuesses] = useState([]);
    const [currentGuess, setCurrentGuess] = useState('');
    const [gameOver, setGameOver] = useState(false);
    const [message, setMessage] = useState('');

    // Check the submitted word and calculate tile colors
    function checkGuess(guess) {
        const result = Array(5).fill('absent');
        const remainingLetters = answer.split('');
        const letters = guess.split('');

        // First check letters in the correct position
        letters.forEach((letter, index) => {
            if (letter === remainingLetters[index]) {
                result[index] = 'correct';
                remainingLetters[index] = null;
                letters[index] = null;
            }
        });

        // Then check letters in the wrong position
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

    const handleKeyPress = useCallback((key) => {
        if (gameOver) return;

        if (key === 'ENTER') {
            if (currentGuess.length !== 5) {
                setMessage('Not enough letters');
                return;
            }

            const result = checkGuess(currentGuess, answer);
            const newGuesses = [
                ...guesses,
                {
                    word: currentGuess,
                    result: result
                }
            ];

            setGuesses(newGuesses);
            setCurrentGuess('');
            setMessage('');

            if (currentGuess === answer) {
                setMessage('Easy peasy.');
                setGameOver(true);
            } else if (newGuesses.length === 6) {
                setMessage(`OOPS! The word was ${answer} hehe`);
                setGameOver(true);
            }
        }

        else if (key === 'BACKSPACE') {
            setCurrentGuess(prev => prev.slice(0, -1));
            setMessage('');
        }

        else if (/^[A-Z]$/.test(key)) {
            if (currentGuess.length < 5) {
                setCurrentGuess(prev => prev + key);
                setMessage('');
            }
        }
    }, [currentGuess, guesses, gameOver, answer]);

    // Physical keyboard support
    useEffect(() => {
        function handleKeyboard(event) {
            if (event.key === 'Enter') {
                handleKeyPress('ENTER');
            } else if (event.key === 'Backspace') {
                handleKeyPress('BACKSPACE');
            } else if (/^[a-zA-Z]$/.test(event.key)) {
                handleKeyPress(event.key.toUpperCase());
            }
        }

        window.addEventListener('keydown', handleKeyboard);

        return () => {
            window.removeEventListener('keydown', handleKeyboard);
        };
    }, [handleKeyPress]);

    // Update keyboard colors using submitted guesses
    const keyStatuses = {};

    guesses.forEach(({ word, result }) => {
        word.split('').forEach((letter, index) => {
            const status = result[index];

            if (
                status === 'correct' ||
                (status === 'present' && keyStatuses[letter] !== 'correct') ||
                (!keyStatuses[letter] && status === 'absent')
            ) {
                keyStatuses[letter] = status;
            }
        });
    });

    // Restart the game
    function restartGame() {
        setGuesses([]);
        setCurrentGuess('');
        setGameOver(false);
        setMessage('');
        setAnswer('BAKER');
    }

    return (
        <div className="app">

            <header className="header">
                <h1>WORDLE</h1>
            </header>

            <div className="game-container">

                <GameBoard
                    guesses={guesses}
                    currentGuess={currentGuess}
                />

                <div className="message-container">
                    {message && (
                        <div className="message">
                            {message}
                        </div>
                    )}
                </div>

                <Keyboard
                    onKeyPress={handleKeyPress}
                    keyStatuses={keyStatuses}
                />

                {/* Show Play Again after winning or losing */}
                {gameOver && (
                    <button
                        className="play-again-button"
                        onClick={restartGame}
                    >
                        PLAY AGAIN?
                    </button>
                )}

            </div>
        </div>
    );
}

export default App;
