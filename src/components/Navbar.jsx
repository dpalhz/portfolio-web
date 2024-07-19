import { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeNavbar = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      closeNavbar(); // Close the navbar after scrolling
    }
  };

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white flex justify-between items-center py-4 px-5 md:px-10 shadow-md">
      <div className="logo text-2xl font-semibold">
        <a href="/" onClick={() => window.location.reload()}>
          Dipa Alhaza
        </a>
      </div>

      <div className="md:hidden">
        <button onClick={toggleNavbar} className="focus:outline-none">
          <div className={`hamburger ${isOpen ? "open" : ""}`}>
            <span className="block w-6 h-1 bg-black mb-1 transition-transform"></span>
            <span className="block w-6 h-1 bg-black mb-1 transition-transform"></span>
            <span className="block w-6 h-1 bg-black transition-transform"></span>
          </div>
        </button>
      </div>

      <div
        className={`nav-links md:flex gap-8 text-lg ${
          isOpen ? "flex" : "hidden"
        } flex-col md:flex-row md:items-center absolute md:relative top-14 md:top-0 left-0 right-0 bg-white md:bg-transparent p-5 md:p-0 shadow-md md:shadow-none bg-opacity-70`}
      >
        <button
          className="nav-link hover:text-gray-700"
          onClick={() => scrollToSection("about")}
        >
          About
        </button>
        <button
          className="nav-link hover:text-gray-700"
          onClick={() => scrollToSection("experience")}
        >
          Experiences
        </button>
        <button
          className="nav-link hover:text-gray-700"
          onClick={() => scrollToSection("projects")}
        >
          Projects
        </button>
        <button
          className="nav-link hover:text-gray-700"
          onClick={() => scrollToSection("contact")}
        >
          Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
