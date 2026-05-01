import { useState } from "react";

const PhoneNumberInput = () => {
  const [phoneNumber, setPhoneNumber] = useState("");

  return (
    <>
      <label htmlFor="forPhoneNo">Phone No: </label>
      <input
        type="number"
        id="forPhoneNo"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
      />
    </>
  );
};

export default PhoneNumberInput;
