import React, { useEffect, useState } from "react";
import API from "../../services/api";

function AdminDashboard() {
  const [drivers, setDrivers] = useState([]);
  const [loads, setLoads] = useState([]);

  useEffect(() => {
    fetchDrivers();
    fetchLoads();
  }, []);

  const fetchDrivers = async () => {
    const res = await API.get("/admin/drivers");
    setDrivers(res.data);
  };

  const fetchLoads = async () => {
    const res = await API.get("/admin/loads");
    setLoads(res.data);
  };

  const verifyDriver = async (id) => {
    await API.patch(`/admin/driver/${id}/verify`);
    fetchDrivers();
  };

  const blockDriver = async (id) => {
    await API.patch(`/admin/driver/${id}/block`);
    fetchDrivers();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🚚 SastaTransport Admin Panel</h1>

      <h2>Drivers</h2>
      {drivers.map((d) => (
        <div key={d._id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <p><b>Name:</b> {d.name}</p>
          <p><b>Phone:</b> {d.phone}</p>
          <p><b>Truck:</b> {d.truckType}</p>
          <p><b>Area:</b> {d.area}</p>
          <p><b>Verified:</b> {d.verified ? "Yes" : "No"}</p>
          <p><b>Blocked:</b> {d.blocked ? "Yes" : "No"}</p>

          {!d.verified && <button onClick={() => verifyDriver(d._id)}>Verify</button>}
          {!d.blocked && <button onClick={() => blockDriver(d._id)}>Block</button>}
        </div>
      ))}

      <h2>Loads</h2>
      {loads.map((l) => (
        <div key={l._id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <p><b>Material:</b> {l.material}</p>
          <p><b>Pickup:</b> {l.pickup}</p>
          <p><b>Drop:</b> {l.drop}</p>
          <p><b>Phone:</b> {l.phone}</p>
          <p><b>Status:</b> {l.status}</p>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
