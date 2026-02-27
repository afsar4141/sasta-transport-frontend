import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    "x-admin-key": "sastatransport-admin-9053"
  }
});

export default API;

