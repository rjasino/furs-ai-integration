import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { checkSimilarity } from "./api";

function App() {
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    const res = await checkSimilarity(text1, text2);
    setResult(res.similarity[0]);
    console.log(res);
  };

  return (
    <>
      <div style={{ padding: 20 }}>
        <h2>Lost Animal Similarity Checker</h2>
        <textarea
          placeholder="Report 1"
          value={text1}
          onChange={(e) => setText1(e.target.value)}
          rows={3}
          cols={40}
        />
        <br />
        <textarea
          placeholder="Report 2"
          value={text2}
          onChange={(e) => setText2(e.target.value)}
          rows={3}
          cols={40}
        />
        <br />
        <button onClick={handleCheck}>Check Similarity</button>

        {result !== null && (
          <p>
            Similarity Score: <strong>{result.toFixed(2)}</strong>
            {result > 0.85 ? " ⚠️ Possibly a duplicate!" : " ✅ Looks unique"}
          </p>
        )}
      </div>
    </>
  );
}

export default App;
