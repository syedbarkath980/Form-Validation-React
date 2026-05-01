import { useState } from "react";

const AgeInput = () => {
  const [age, setAge] = useState("");

  return (
    <>
      <label htmlFor="forAge">Age: </label>
      <input
        type="number"
        id="forAge"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <span className="validation-message">
        {age > 18 && age < 100 ? "" : "Please enter an age between 19 and 99."}
      </span>
    </>
  );
};

export default AgeInput;
