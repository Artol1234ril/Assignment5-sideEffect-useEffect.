import { useEffect } from "react";
export default function UseEffect1() {
useEffect(() => {
    console.log("Component Mounted");
}, []);
}