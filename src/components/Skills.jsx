import skills from '../data/skills'
import SkillCard from './SkillCard'
import './Skills.css'

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <div className="skills-heading">
          <div>
            <p className="skills-label">My Skills</p>

            <h2 className="skills-title">
              Technologies I work with
            </h2>
          </div>

          <p className="skills-introduction">
            Technologies and tools I have used for web development,
            mobile applications, database management and data visualisation.
          </p>
        </div>

    <div className="skills-grid">
       {skills.map((skill) => (
        <SkillCard
        key={skill.id}
        name={skill.name}
        shortName={skill.shortName}
        description={skill.description}
        level={skill.level}
    />
  ))}
</div>
      </div>
    </section>
  )
}

export default Skills