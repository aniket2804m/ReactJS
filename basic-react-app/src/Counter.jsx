import { useState } from 'react';

export default function Counter() {
    let [count, setCount] = useState(0);

    let inccount = () => {
        setCount(count + 1);

    };

    return (
        <div>
            <h3>Count = {count} </h3>
            <button onClick={inccount}>Increase Count</button>
        </div>
    );
}