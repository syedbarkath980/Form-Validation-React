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

const App = () => {
  return (
    <div className="landing">
      <h1>SIGN-UP</h1>
      <form action="/">
        <section className="form-section">
          <h2 className="section-title">Basic Info</h2>
          <div className="field-block">
            <NameInput />
          </div>
          <div className="field-block">
            <EmailInput />
          </div>
          <div className="field-block">
            <PasswordInput />
          </div>
          <div className="field-block">
            <ConfirmPasswordInput />
          </div>
        </section>

        <section className="form-section">
          <h2 className="section-title">Additional Info</h2>
          <div className="field-block">
            <PhoneNumberInput />
          </div>
          <div className="field-block">
            <AgeInput />
          </div>
        </section>

        <section className="form-section">
          <h2 className="section-title">Preferences</h2>
          <div className="choice-block">
            <GenderInput />
          </div>
          <div className="choice-block">
            <SkillsInput />
          </div>
        </section>

        <section className="form-section">
          <h2 className="section-title">Other</h2>
          <div className="field-block">
            <CountryInput />
          </div>
          <div className="terms-row">
            <input type="checkbox" id="forterms&conditions" />
            <label htmlFor="forterms&conditions">Terms and Conditions</label>
          </div>
        </section>
      </form>
    </div>
  );
};

export default App;
