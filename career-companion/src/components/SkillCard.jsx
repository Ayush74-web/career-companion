function SkillCard({ skill, level, onDelete }) {
  return (
    <div className="skill-card">
      <h3>{skill}</h3>
      <p>Level: {level}</p>
      <button onClick={onDelete}>❌ Remove</button>
    </div>
  );
}

export default SkillCard;
