import { useState } from "react";

const EmailInput = () => {
  const [email, setEmail] = useState("");

  return (
    <>
      <label htmlFor="forEmail">E-mail: </label>
      <input
        value={email}
        type="email"
        id="forEmail"
        onChange={(e) => setEmail(e.target.value)}
      />
      <span className="validation-message">
        {email.includes("@") ? "" : "Please enter a valid email address."}
      </span>
    </>
  );
};

export default EmailInput;
