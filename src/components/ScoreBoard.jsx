import {useState} from 'react';

function ScoreBoard({player}) {
    const [score, setScore] = useState(0);

    return (
        <div style={{ textAlign: 'center' }}>
            <h2>{player} - {score}</h2>
            <button onClick={() => setScore(score - 1)} disabled={score === 0}>-</button>
            <button onClick={() => setScore(score + 1)}>+</button>
            <button onClick={() => setScore(0)}>Reset</button>
        </div>
    );
}
export default ScoreBoard;