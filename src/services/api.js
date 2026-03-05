import axios from "axios";

const API = axios.create({
  baseURL: "https://sasta-transport-backend.onrender.com",
  headers: {
    "x-admin-key": "sastatransport-admin-9053"
  }
});

export default API;

