import axios from "axios";
import { api } from "../lib/api";

export const authService = {
    login: (credentials) => {
        return axios.post(`${import.meta.env.VITE_API_URL}/auth/login/`, credentials, {
            headers: {
                "Content-Type": 'application/json'
            },
            withCredentials: true,
        });
    },
    logout: () => {
        return api.post("/auth/logout/");
    }
}