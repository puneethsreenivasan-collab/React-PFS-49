import React from "react";

const B = (Props) => {
  return (
    <div>
      <h1> this is B</h1>
      {Props.data}
      <br />
      {Props.data1}
    </div>
  );
};

export default B;
