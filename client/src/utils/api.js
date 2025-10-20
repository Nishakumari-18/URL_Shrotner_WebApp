import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000" });

export const shortenURL = (data) => API.post("/shorten", data);