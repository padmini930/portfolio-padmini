const About = () => {

  const skills = {
    Frontend: ["HTML", "CSS", "JavaScript","ReactJs"],
    Backend: ["Java"],
    Database: ["MySQL"]
  };

  return (
    <section className="about" id="about">
      <h1>About Me</h1>

      <p className="about-text">
        I am a motivated fresher with strong skills in Java and web technologies.
      </p>

      <div className="skillbox">
        {Object.keys(skills).map((category, index) => (
          <div key={index} className="skill-category">
            <h3>{category}</h3>

            {skills[category].map((skill, i) => (
              <span key={i} className="set">{skill}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
