import { api } from "../lib/api";

export const authService = {
    login: (credentials) => {
        return api.post("/auth/login/", credentials, {
            withCredentials: true
        });
    },
    logout: () => {
        return api.post("/auth/logout/");
    }
}