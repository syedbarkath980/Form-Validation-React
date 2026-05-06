const GenderInput = () => {
  return (
    <>
      <p>Gender :</p>

      <input type="radio" id="forMale" name="gender" />
      <label htmlFor="forMale" className="genderRadio">
        Male{" "}
      </label>

      <input
        type="radio"
        id="forFemale"
        name="gender"
        className="genderRadio"
      />
      <label htmlFor="forFemale" className="genderRadio">
        Female{" "}
      </label>
    </>
  );
};

export default GenderInput;
