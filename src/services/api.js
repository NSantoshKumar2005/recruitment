import axios from "axios";

const api = axios.create({
  baseURL: "https://recruitmentbackendapi.onrender.com",
});

export default api;