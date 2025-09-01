import { useState } from "react";

    function init() {
        console.log("init function is called")
        return Math.random();
    }

export default function Counter() {
    let [count, setCount] = useState(init);
    console.log("Component was re-rendered");

    function incCount() {
        setCount((currCount) => {
            return currCount + 1;
        });

        // setCount(2 + count);
    }

    return (
        <>
        <h3>Counter = {count}</h3>
        <button onClick={incCount}>Increase Count</button>
        </>
    )
}