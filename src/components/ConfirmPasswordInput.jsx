import { useState } from "react";

const ConfirmPasswordInput = ({ password }) => {
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <>
      <label htmlFor="confirmPasswordInput">Confirm Password: </label>
      <input
        value={confirmPassword}
        type="text"
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <span className="validation-message">
        {confirmPassword == password ? "" : "Passwords do not match."}
      </span>
    </>
  );
};

export default ConfirmPasswordInput;
