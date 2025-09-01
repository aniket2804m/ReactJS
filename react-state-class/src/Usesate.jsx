import { useState } from "react";

export default function Usesate() {
    let [count, setCount] = useState(0);

    let incCount = () => {
        setCount(count+1);
        console.log(count);
    };

    return (
        <div>
            <h3>Cont = {count}</h3>
            <button onClick={incCount}>Increase Count</button>
        </div>
    )
}