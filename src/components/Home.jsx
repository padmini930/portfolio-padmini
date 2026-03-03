import { FaInstagram, FaLinkedin, FaGithub, FaDribbble } from "react-icons/fa";

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-left">

        <span className="home-tag">Padmini Rout</span>

        <h1 className="home-title">
          I'm <br />
          <span>FULL STACK DEVELOPER</span>
        </h1>

        <p className="home-desc">
          Backend developer with strong problem-solving skills.
        </p>

        <div className="home-buttons">
          <button className="hire-btn">Hire Me</button>
          <button className="cv-btn">Download CV</button>
        </div>

        {/* Social Icons */}
        <div className="home-social">
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>

          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>

          <a href="https://dribbble.com" target="_blank" rel="noreferrer">
            <FaDribbble />
          </a>
        </div>

      </div>

      <div className="home-right">
        {/* <div className="home-image"> */}
          <img src="/image.png"alt="profile" className="hero-img"/>

        </div>
      {/* </div> */}
    </section>
  );
};

export default Home;