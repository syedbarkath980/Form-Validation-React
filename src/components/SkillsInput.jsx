import { useState } from "react";

const SkillsInput = () => {
  const [html, setHtml] = useState(false);
  const [css, setCss] = useState(false);
  const [js, setJs] = useState(false);
  const [react, setReact] = useState(false);

  return (
    <>
      <p className="section-inline">Skills :</p>
      <div className="inline-items">
        <input
          type="checkbox"
          id="forHTML"
          value={html}
          onClick={(e) => setHtml(e.target.value)}
        />
        <label htmlFor="forHTML">HTML</label>

        <input
          type="checkbox"
          id="forCss"
          value={css}
          onClick={(e) => setCss(e.target.value)}
        />
        <label htmlFor="forCss">CSS</label>

        <input
          type="checkbox"
          id="forJs"
          value={js}
          onClick={(e) => setJs(e.target.value)}
        />
        <label htmlFor="forJs">JS</label>

        <input
          type="checkbox"
          id="forReact"
          value={react}
          onClick={(e) => setReact(e.target.value)}
        />
        <label htmlFor="forReact">React</label>
      </div>

      {/*NOT WORKING WHEN EVERYTHING IS UNCHECKED, i think we hve to run a loop*/}
      <span className="validation-message">
        {html || css || js || react ? "" : "Please select at least one skill."}
      </span>
    </>
  );
};

export default SkillsInput;
