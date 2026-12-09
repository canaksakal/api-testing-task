import axios from "axios";
import { config } from "../config/environment.js";

export const api = axios.create({
  baseURL: config.baseUrl,
  timeout: config.requestTimeout,
  headers: { Accept: "application/json" },
  validateStatus: () => true,
});
