const PasswordInput = ({ password, setPassword }) => {
  return (
    <>
      <label htmlFor="forPassword">Password: </label>
      <input
        value={password}
        type="password"
        id="forPassword"
        onChange={(e) => setPassword(e.target.value)}
      />
      <span className="validation-message">
        {password.length > 7
          ? ""
          : "Password must be at least 8 characters long."}
      </span>
    </>
  );
};

export default PasswordInput;
