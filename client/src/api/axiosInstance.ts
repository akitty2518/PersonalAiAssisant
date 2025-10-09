import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://assistant-production-911e.up.railway.app",
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  },
});

export default axiosInstance;
