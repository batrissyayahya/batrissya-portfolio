import profile from "../data/profile";
import aboutImage from "../assets/profile/about.jpg";
import "./About.css";

function About() {
  const about = profile.about;

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-visual">

          <div className="about-image-placeholder">

            <span className="about-decoration about-decoration-one"></span>
            <span className="about-decoration about-decoration-two"></span>

            <div className="about-placeholder-content">

              <span className="about-placeholder-label">
                Personal Portfolio
              </span>

              <div className="about-image-circle">
                <img
                  src={aboutImage}
                  alt="Nurain Batrissya"
                  className="about-profile-image"
                />
              </div>

            </div>

          </div>

          <div className="about-floating-card">

            <span className="about-floating-icon">
              ✦
            </span>

            <div>
              <p>MUET: Band 4.0</p>
                <p>Diploma CGPA: 3.78</p>

            </div>
        

          </div>

        </div>


        <div className="about-content">

          <p className="section-label">
            {about.label}
          </p>

          <h2 className="about-title">
            {about.title}
          </h2>

          <div className="about-description">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about-highlights">

            {about.highlights.map((item) => (
              <article
                className="about-highlight"
                key={item.number}
              >
                <span className="about-highlight-number">
                  {item.number}
                </span>

                <div>
                  <h3>{item.label}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;