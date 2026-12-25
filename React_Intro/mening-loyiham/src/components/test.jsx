import { useState } from "react";

function Test() {
  const [son, ozgartirSon] = useState(0);
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");

  return (
    <div>
      <h1>{son}</h1>

      <button onClick={() => ozgartirSon(son + 1)}>Oshir</button>
      <button onClick={() => ozgartirSon(son - 1)}>Kamaytir</button>
      <button onClick={() => ozgartirSon(0)}>Qaytarish</button>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>

      {show && <h1>Salom</h1>}

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>{name}</p>
    </div>
  );
}

export default Test;