import React, { useState, useEffect} from "react";

const MyComponent = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("My Component is mounting...");
    }, []);

    useEffect(() => {
        console.log("Count got Updated");
    }, [count]);

    return (
        <div>
            <p>Count is {count} </p>
            <button onClick={() => setCount(count+1)}>Update</button>
        </div>
    );
};

export default MyComponent;