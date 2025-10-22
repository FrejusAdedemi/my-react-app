import { useState } from 'react';

function Counter(){
    // Déclare une variable d'état appelée "count", initialisée à 0
    const [count, setCount] = useState(0);
    

    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Compteur : {count}</h2>
            <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>-</button>
            <button  onClick={() => setCount(count + 1)}>+</button>
        </div>
    );
}
export default Counter;