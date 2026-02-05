import { useEffect } from "react";
import { useState } from "react";
export default function UseEffect2_3() {
const [count, setCount] = useState(0);
    useEffect(() => {
    console.log("Count changed");
    document.title = `Count: ${count}`;
},[count])
return (
    <div>
    <h1>Count: {count}</h1>
    <button onClick={() => setCount(count + 1)}>Count: {count}</button>
    </div>
)
}