import axios from "axios";

export const authAPI = axios.create({
  baseURL: "http://localhost:5000"
});

export const todoAPI = axios.create({
  baseURL: "http://localhost:5001"
});