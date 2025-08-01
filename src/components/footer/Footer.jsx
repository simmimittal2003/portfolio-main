import React from "react";
import { FaBehance, FaDribbble, FaGithub, FaLinkedin, FaTwitter  , FaEnvelope} from "react-icons/fa";
import "./footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container container grid">
        <div className="footer__socials">
          <a href="https://www.linkedin.com/in/simmi-mittal-a51b822a7/" className="footer__social-link">
            <FaLinkedin />
          </a>

          <a href="https://github.com/simmimittal2003" className="footer__social-link">
            <FaGithub />
          </a>

          <a href="mailto:mittalsimmi007@gmail.com" className="home__social-link">
            <FaEnvelope />
          </a>
        </div>

        <p className="footer__copyright text-cs">
          &copy; 2025 <span>Simmi</span>. All rights Reserved
        </p>

        <p className="footer__copyright text-cs">
          Developed by <span>Simmi Mittal</span>{" "}
        </p>
      </div>
    </footer>
  );
};
