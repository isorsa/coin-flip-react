import "./styles.css";
import { useState } from "react";

export default function App() {
  const [coin, setCoin] = useState("");
  const [history, setHistory] = useState([]);
  const flipCoin = () => {
    const rand = Math.random() * 100;
    const state = rand > 50 ? "tail" : "head";
    setCoin(state);
    setHistory([state, ...history]);
  };

  return (
    <>
      <button
        onClick={flipCoin}
        style={{
          borderRadius: "50px",
          width: "100px",
          height: "100px",
          padding: "20px",
        }}
      >
        {coin ? coin : "Click"}
      </button>
      <div>
        {history.map((item, idx) => {
          return <p key={idx}>{item}</p>;
        })}
      </div>
    </>
  );
}
