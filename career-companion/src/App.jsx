import { useEffect, useState } from "react";
import SkillCard from "./components/SkillCard";

function App() {
  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem("skills");
    return saved ? JSON.parse(saved) : [
      { skill: "HTML", level: "Beginner" },
      { skill: "CSS", level: "Intermediate" },
    ];
  });

  const [newSkill, setNewSkill] = useState("");
  const [newLevel, setNewLevel] = useState("");

  function addSkill() {
    if (newSkill === "" || newLevel === "") return;

    setSkills([...skills, { skill: newSkill, level: newLevel }]);
    setNewSkill("");
    setNewLevel("");
  }

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

return (
  <div className="container">
    <h1>Career Companion 🚀</h1>

    <div className="form">
      <input
        placeholder="Skill name"
        value={newSkill}
        onChange={(e) => setNewSkill(e.target.value)}
      />

      <input
        placeholder="Skill level"
        value={newLevel}
        onChange={(e) => setNewLevel(e.target.value)}
      />

      <button onClick={addSkill}>Add</button>
    </div>

    {skills.map((item, index) => (
      <SkillCard
        key={index}
        skill={item.skill}
        level={item.level}
        onDelete={() =>
          setSkills(skills.filter((_, i) => i !== index))
        }
      />
    ))}
  </div>
);


}

export default App;
