import Navbar from "../../components/Navbar";
import React, { useState } from "react";
import API from "../../services/api";


function LoadPost() {
  const [material, setMaterial] = useState("");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const submitLoad = async () => {
    if (!material || !pickup || !drop || !phone) {
      alert("All fields are required");
      return;
    }

    try {
      setLoading(true);
      await API.post("/load", { material, pickup, drop, phone });
      alert("Load posted successfully 🚚");
      setMaterial("");
      setPickup("");
      setDrop("");
      setPhone("");
    } catch (err) {
      alert("Error posting load");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ✅ Navbar Added Here */}
      <Navbar />

      <div style={styles.page}>
        <div style={styles.card}>
          <h2 style={styles.title}>Post Transport Load</h2>

          <input
            placeholder="Material (Sand, Cement, Bricks)"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Pickup Location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Drop Location"
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Contact Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
          />

          <button onClick={submitLoad} disabled={loading} style={styles.button}>
            {loading ? "Posting..." : "Post Load"}
          </button>
        </div>
      </div>
    </>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    paddingTop: "80px",   // ✅ Important for fixed navbar spacing
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6"
  },
  card: {
    width: "90%",
    maxWidth: "400px",
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  title: {
    marginBottom: "20px",
    color: "#1f2937"
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#ff6b00",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px"
  }
};

export default LoadPost;