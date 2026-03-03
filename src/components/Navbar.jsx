import { FaDownload } from "react-icons/fa";
import myCV from "../assets/myCV.pdf";

const Navbar = () => {

  const navItems = ["Home", "About", "Projects", "Contact"];

  return (
    <nav className="navbar">
      <div className="logo">PADMINI ROUT</div>

      <ul className="nav-links">
        {navItems.map((item, index) => (
          <li key={index}>
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>

      <a href={myCV} download className="cvbtn">
        <FaDownload className="cv-icon" />
        Download CV
      </a>
    </nav>
  );
};

export default Navbar;
