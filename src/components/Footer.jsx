function Footer() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="footer-container flex flex-col justify-center items-center my-5 gap-4">
      <div className="footer-content">
        <div className="footer-links md:flex hidden gap-20 text-xl">
          <button
            onClick={() => scrollToSection("about")}
            className="nav-link cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("experience")}
            className="nav-link hover:text-gray-600 cursor-pointer"
          >
            Experience
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="nav-link hover:text-gray-600 cursor-pointer"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="nav-link hover:text-gray-600 cursor-pointer"
          >
            Contact
          </button>
        </div>
      </div>
      <div className="footer-copyright text-gray-700 text-lg text-center">
        Copyright © 2024 Dipa Alhaza. All Rights Reserved.
      </div>
    </div>
  );
}

export default Footer;
