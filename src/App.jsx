import {
  AgeInput,
  ConfirmPasswordInput,
  CountryInput,
  EmailInput,
  GenderInput,
  NameInput,
  PasswordInput,
  PhoneNumberInput,
  SkillsInput,
} from "./index";

import { useState } from "react";

const App = () => {
  const [password, setPassword] = useState("");
  const [termsconditions, setTermsconditions] = useState(false);

  return (
    <div className="landing">
      <h1>SIGN-UP</h1>
      <form action="/">
        <NameInput />
        <br />
        <br />
        <EmailInput />
        <br />
        <br />
        <PasswordInput password={password} setPassword={setPassword} />
        <br />
        <br />
        <ConfirmPasswordInput password={password} setPassword={setPassword} />
        <br />
        <br />
        <br />

        <p>Additonal Info:-</p>
        <br />
        <PhoneNumberInput />
        <br />
        <br />
        <AgeInput />
        <br />
        <br />
        <GenderInput />
        <br />
        <br />
        <br />

        <SkillsInput />
        <br />
        <br />
        <br />
        <CountryInput />
        <br />
        <br />
        <br />
        <div className="inline-items">
          <input
            type="checkbox"
            id="forterms&conditions"
            value={termsconditions}
            onClick={(e) => setTermsconditions(e.target.value)}
          />
          <label htmlFor="forterms&conditions">Terms and Conditions</label>
          <span className="validation-message">
            {termsconditions ? "" : "You must accept the Terms and Conditions."}
          </span>
        </div>
        {/* Not working when unchecked */}
      </form>
    </div>
  );
};

export default App;
