import { useEffect } from "react";
import { useState } from "react";
export default function UseEffect4() {
const [time, setTime] = useState(0);
useEffect(() => {

    const id = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
    } ,1000);
    return () => {
        clearInterval(id);
    }
}, []);
return(
    <div>
      <h2>Timer</h2>
      <p>{time} seconds</p>
    </div>
)
}