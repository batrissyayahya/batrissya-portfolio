import './SkillCard.css'

function SkillCard({
  name,
  shortName,
  description,
  level,
}) {
  return (
    <article className="skill-card">
      <div className="skill-card-header">
        <div className="skill-icon" aria-hidden="true">
          {shortName}
        </div>

        <span className="skill-level">
          {level}
        </span>
      </div>

      <div className="skill-card-content">
        <h3 className="skill-name">
          {name}
        </h3>

        <p className="skill-description">
          {description}
        </p>
      </div>
    </article>
  )
}

export default SkillCard