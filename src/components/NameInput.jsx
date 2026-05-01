import { useState } from "react";

const NameInput = () => {
  const [name, setName] = useState("");

  return (
    <>
      <label htmlFor="for-name">Name: </label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        id="for-name"
      />
      <span className="validation-message">
        {name.length ? "" : "Please enter name."}
      </span>
    </>
  );
};

export default NameInput;
