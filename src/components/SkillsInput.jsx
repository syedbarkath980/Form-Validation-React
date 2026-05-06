const SkillsInput = () => {
  return (
    <>
      <p className="section-inline">Skills :</p>
      <div className="inline-items">
        <input type="checkbox" id="forHTML" />
        <label htmlFor="forHTML">HTML</label>

        <input type="checkbox" id="forCss" />
        <label htmlFor="forCss">CSS</label>

        <input type="checkbox" id="forJs" />
        <label htmlFor="forJs">JS</label>

        <input type="checkbox" id="forReact" />
        <label htmlFor="forReact">React</label>
      </div>
    </>
  );
};

export default SkillsInput;
