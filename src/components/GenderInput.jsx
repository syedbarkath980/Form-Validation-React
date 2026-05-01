import { useState } from "react";

const GenderInput = () => {
  const [male, setMale] = useState(false);
  const [female, setFemale] = useState(false);

  return (
    <>
      <p>Gender :</p>

      <input
        type="radio"
        id="forMale"
        name="gender"
        value={male}
        onClick={(e) => setMale(e.male ? false : true)}
      />
      <label htmlFor="forMale">Male</label>

      <input
        type="radio"
        id="forFemale"
        name="gender"
        value={female}
        onClick={(e) => setFemale(e.male ? false : true)}
      />
      <label htmlFor="forFemale">Female</label>
      <span className="validation-message">
        {male || female ? "" : "Please select your gender."}
      </span>
    </>
  );
};

export default GenderInput;
