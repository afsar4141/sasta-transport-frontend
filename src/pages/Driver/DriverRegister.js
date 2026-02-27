import Navbar from "../../components/Navbar";
import React, { useState } from "react";
import API from "../../services/api";


function DriverRegister() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    truckType: "",
    area: "",
    city: "Lucknow"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await API.post("/driver", form);
      alert("Driver Registered Successfully 🚚");
      setForm({
        name: "",
        phone: "",
        truckType: "",
        area: "",
        city: "Lucknow"
      });
    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
  <>
    <Navbar />
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Driver Registration</h2>

        <input name="name" placeholder="Full Name"
          value={form.name} onChange={handleChange} style={styles.input} />

        <input name="phone" placeholder="Phone Number"
          value={form.phone} onChange={handleChange} style={styles.input} />

        <input name="truckType" placeholder="Truck Type"
          value={form.truckType} onChange={handleChange} style={styles.input} />

        <input name="area" placeholder="Area"
          value={form.area} onChange={handleChange} style={styles.input} />

        <input name="city" placeholder="City"
          value={form.city} onChange={handleChange} style={styles.input} />

        <button onClick={handleSubmit} style={styles.button}>
          Register Driver
        </button>
      </div>
    </div>
  </>
);
}

const styles = {
  page: {
    minHeight: "100vh",
    paddingTop: "80px",   // 👈 Important for navbar space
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
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px"
  }
};

export default DriverRegister;