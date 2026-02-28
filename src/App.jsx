import { Suspense } from "react";
import "./App.css";
import Bottles from "./components/bottles/bottles";

const waterBottlesLoaded = fetch("./bottle.json").then((res) => res.json());

function App() {
  return (
    <>
      <h1>water Bottle Is loading</h1>
     
      <Suspense fallback={<p>Water Bottle is Loading...</p>}>
        <Bottles waterBottlesLoaded={waterBottlesLoaded}></Bottles>
      </Suspense>
    </>
  );
}

export default App;
