import React from "react";
import logo from "/images/nav-logo.svg";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 p-3 md:p-9">
      <img src={logo} alt="nav-logo" className="md:w-24 w-20" />
    </nav>
  );
};

export default Navbar;
