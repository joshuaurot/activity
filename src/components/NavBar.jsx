import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">My SMC Portal</div>
      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#register" className="active">Register</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;