import React from 'react'
import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
function Footer() {
  return (
    <div>
   <footer className="bg-dark text-light text-center py-4 mt-auto">
      <div className="container">
        <h5 className="mb-2">🍽️ Table Tracker</h5>
        <p className="mb-3 text-muted">
          Track, manage, and organize your tables with ease.
        </p>

        {/* Social Media Icons */}
        <div className="d-flex justify-content-center gap-4 mb-3">
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light fs-4"
          >
            <FaInstagram />
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light fs-4"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light fs-4"
          >
            <FaLinkedin />
          </a>
        </div>

        <small className="text-secondary">
          © {new Date().getFullYear()} Table Tracker | Built with ❤️ using React & Bootstrap
        </small>
      </div>
    </footer>

    </div>
  )
}

export default Footer
