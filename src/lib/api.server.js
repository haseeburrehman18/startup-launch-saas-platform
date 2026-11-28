import axios from "axios";
import { cookies } from "next/headers";
import { refreshToken } from "./actions/auth";

const backendUrl =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://localhost:3000";

export const serverApi = axios.create({
  baseURL: backendUrl,
  headers: { "Content-Type": "application/json" },
});

serverApi.interceptors.request.use(async (config) => {
  const accessToken = (await cookies()).get("accessToken")?.value;
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

serverApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config;
    if (error.response?.status !== 401 || !request || request._retry) {
      return Promise.reject(error);
    }

    request._retry = true;
    if (!(await refreshToken())) {
      return Promise.reject(error);
    }

    const accessToken = (await cookies()).get("accessToken")?.value;
    if (accessToken) {
      request.headers.Authorization = `Bearer ${accessToken}`;
    }
    return serverApi(request);
  },
);