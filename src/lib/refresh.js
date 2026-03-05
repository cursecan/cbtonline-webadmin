import axios from "axios";
import { tokenStore } from "../store/tokenStore";

export const refreshApi = async () => {
  try {
    const response = await axios.post(
        import.meta.env.VITE_API_URL + "/auth/refresh/", {}, {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true,
            timeout: 10000,
        }
    );

    tokenStore.setAccessToken(response.data.access);
    return true

  } catch  {
    throw new Error("Refresh token failed");
  }
}