import './Experience.css'

const experiences = [
  {
    number: '01',
    date: 'August 2021 — July 2024',
    category: 'Education',
    title: 'Diploma in Information Technology',
    organisation: 'Universiti Kuala Lumpur (MIIT)',
    description:
      'Built a strong foundation in programming, databases, web development, system development and information technology.',
    achievement: 'CGPA: 3.78',
    status: 'Completed',
  },

  {
    number: '02',
    date: 'March — July 2024',
    category: 'Internship',
    title: 'IT Support Intern',
    organisation: 'Majlis Perbandaran Batu Pahat, Johor',
    description:
      'Provided IT support by troubleshooting hardware and software issues for staff. Assisted in the development of the Sistem Aduan ICT, which enabled staff to report technical issues for the ICT team to review and resolve.',
    status: 'Completed',
  },

  {
    number: '03',
    date: 'October 2024 — Present',
    category: 'Education',
    title: 'Bachelor of Software Engineering',
    organisation: 'Universiti Pendidikan Sultan Idris (UPSI)',
    description:
      'Currently pursuing a Bachelor of Software Engineering (Educational Software) with Honours while developing skills in software development, databases, system design and data-related technologies.',
    achievement: 'Current CGPA: 3.69',
    status: 'Ongoing',
  },

{
  number: '04',
  date: 'September 2026',
  category: 'Competition',
  title: 'CodeNection 2026',
  organisation: 'Participant',
  description:
    'Participated in CodeNection 2026 to gain practical experience through collaboration, problem-solving and applying technology skills in a competitive environment.',
status: 'Participated',
  },
{
  number: '05',
  date: '2026 — Present',
  category: 'Final Year Project',
  title: 'AuRA: AI-Based Gold Price Prediction System',
  organisation: 'AI-Based Gold Price Prediction System',
  description:
    'Developing an AI-based gold price prediction system that combines historical gold price data with financial news sentiment using NLP, VADER and LSTM. The system also includes a dashboard and educational module for beginner investors.',
  status: 'In Progress',
},
{
  number: '06',
  date: 'December 2026 — Present',
  category: 'Certification',
  title: 'Google Data Analytics Professional Certificate',
  organisation: 'Google · Coursera',
  description:
    'Currently pursuing the Google Data Analytics Professional Certificate to develop foundational skills in data cleaning, data analysis, SQL, spreadsheets, data visualization and analytical problem-solving.',
  status: 'In Progress',
},


]

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        {/* Heading */}
        <div className="experience-heading">
          <div>
            <p className="experience-label">
              My Journey
            </p>

            <h2 className="experience-title">
              Experience & Education
            </h2>
          </div>

          <p className="experience-introduction">
            A timeline of my academic journey, practical experience,
            projects and activities that have shaped my skills and interests.
          </p>
        </div>

        {/* Timeline */}
        <div className="experience-timeline">

          {experiences.map((experience) => (
            <div
              className={`experience-item ${
                experience.status === 'Ongoing'
                  ? 'experience-item-ongoing'
                  : ''
              }`}
              key={experience.number}
            >

              {/* Card */}
              <article className="experience-card">

                <div className="experience-card-top">
                  <p className="experience-date">
                    {experience.date}
                  </p>

                  <span className="experience-category">
                    <span className="experience-category-dot"></span>
                    {experience.category}
                  </span>
                </div>

                <h3 className="experience-card-title">
                  {experience.title}
                </h3>

                <p className="experience-organisation">
                  {experience.organisation}
                </p>

                <p className="experience-description">
                  {experience.description}
                </p>

                {experience.achievement && (
                  <p className="experience-achievement">
                    {experience.achievement}
                  </p>
                )}

{experience.status && (
  <div className="experience-status">
    <span className="experience-status-dot"></span>
    {experience.status}
  </div>
)}
              </article>

              {/* Timeline number */}
              <div className="experience-number">
                {experience.number}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Experience