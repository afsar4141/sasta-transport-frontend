import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>🚚 Sasta Transport</div>

      <div
        style={{
          ...styles.links,
          display: menuOpen ? "flex" : "",
        }}
      >
        <Link to="/" style={styles.link} onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link
          to="/driver-register"
          style={styles.link}
          onClick={() => setMenuOpen(false)}
        >
          Driver
        </Link>

        <Link
          to="/shop-register"
          style={styles.link}
          onClick={() => setMenuOpen(false)}
        >
          Post Load
        </Link>
      </div>

      {/* <div
        style={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div> */}
    </nav>
  );
}

const styles = {
  nav: {
    width: "100%",
    backgroundColor: "#1e3a8a",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    position: "relative",
  },
  logo: {
    fontWeight: "bold",
    fontSize: "18px",
  },
  links: {
    gap: "20px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    margin: "10px"
  },
  hamburger: {
    fontSize: "24px",
    cursor: "pointer",
    display: "block",
  },
};

export default Navbar;