import React, { useState } from "react";

const State = () => {
  let [count, setCount] = useState(0);

//   const inc = () => {
//     setCount(count + 1);
//   };
  const dec = () => {
    setCount(count - 1);
  };

  return (
    <div>
      {count}
      <button
        onClick={() => { setCount(count + 1);}}>
        Inc 1
      </button>
      <button onClick={dec}>dec 1</button>
    </div>
  );
};

export default State;
