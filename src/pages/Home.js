import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🚚 Sasta Transport</h1>

        <p style={styles.subtitle}>
          Fast & Reliable Local Transport for Your Business
        </p>

        <div style={styles.buttonContainer}>
          <button
            style={styles.primaryButton}
            onClick={() => navigate("/driver-register")}
          >
            Register as Driver
          </button>

          <button
            style={styles.secondaryButton}
            onClick={() => navigate("/shop-register")}
          >
            Post a Load
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #1e3a8a, #2563eb)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    backgroundColor: "white",
    padding: "40px 25px",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "420px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  title: {
    fontSize: "28px",
    marginBottom: "10px",
    color: "#1e3a8a",
  },
  subtitle: {
    fontSize: "15px",
    marginBottom: "30px",
    color: "#555",
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  primaryButton: {
    padding: "14px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
  secondaryButton: {
    padding: "14px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "2px solid #2563eb",
    backgroundColor: "white",
    color: "#2563eb",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default Home;