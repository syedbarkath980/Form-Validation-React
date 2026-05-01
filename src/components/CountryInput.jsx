import { useState } from "react";

function CountryInput() {
  const [country, setCountry] = useState("");
  return (
    <>
      <label htmlFor="forCountry">Country: </label>
      <select
        name="Country"
        id="forCountry"
        onSelect={(e) => setCountry(e.target.value)}
      >
        <option value="India">India</option>
        <option value="China">China</option>
        <option value="US">US</option>
        <option value="IRAN">IRAN</option>
      </select>

      {console.log(country)}
    </>
  );
}

export default CountryInput;
