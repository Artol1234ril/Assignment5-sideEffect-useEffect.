import { useEffect } from "react";
import { useState } from "react";
export default function UseEffect5() {
    const [count, setCount] = useState(true);
    useEffect(() => {
        if (count == false) {
            console.log("Effect is running");
        }
    },[count]);
    return (
        <div>
            <button style={{backgroundColor : count ? "green":"red"}} onClick={() => setCount(!count)}>ON / OFF</button>
        </div>
    )
}