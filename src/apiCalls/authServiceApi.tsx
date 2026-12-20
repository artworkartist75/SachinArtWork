import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

export const authService = {
  register: async (data: {
    name: string;
    email: string;
    password: string;
    otp?: string;
  }) => {
    const res = await API.post("/auth/register", data);
    return res.data;
  },

  reSendOtp: async (data: { email: string; name?: string }) => {
    const res = await API.post("/auth/resend-otp", data);
    return res.data;
  },

  verifyOtp: async (data: { email: string; otp: string }) => {
    const res = await API.post("/auth/verify-otp", data);
    return res.data;
  },

  login: async (data: {
    email: string;
    password: string;
  }) => {
    const res = await API.post("/auth/login", data);
    return res.data;
  },

  googleLogin: async (credential: string) => {
    const res = await API.post("/auth/google", {
      credential,
    });
    return res.data;
  },

  getCurrentUser: async () => {
    const res = await API.get("/auth/me");
    return res.data;
  },

  logout: async () => {
    const res = await API.post("/auth/logout");
    return res.data;
  },
};

export default API;