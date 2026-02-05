import { useState } from "react";
import "./main.css";

import UseEffect1 from "./Component/use-effect-1";
import UseEffect2_3 from "./Component/use-effect-2&3";
import UseEffect4 from "./Component/use-effect-4";
import UseEffect5 from "./Component/use-effect-5";
import UseEffect6_7 from "./Component/use-effect-6&7";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1> React UseEffect </h1>
      </header>

      <div className="content">
        <UseEffect1 />
        <UseEffect2_3 />
        <UseEffect4 />
        <UseEffect5 />
        <UseEffect6_7 />
      </div>
    </div>
  );
}

export default App;