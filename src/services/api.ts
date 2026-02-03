import axios from "axios";

export const API_URL =
  "https://0r52svm1-5000.inc1.devtunnels.ms";

export const api = axios.create({
  baseURL: API_URL,
});
