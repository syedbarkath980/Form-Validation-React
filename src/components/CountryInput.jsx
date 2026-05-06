function CountryInput() {
  return (
    <>
      <label htmlFor="forCountry">Country: </label>
      <select name="Country" id="forCountry">
        <option value="India">India</option>
        <option value="China">China</option>
        <option value="US">US</option>
        <option value="IRAN">IRAN</option>
      </select>
    </>
  );
}

export default CountryInput;
