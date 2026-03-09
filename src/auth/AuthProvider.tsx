import { createContext, use, useContext, useEffect, useState } from "react";
import { profileService } from "../service/profile.service";
import { authService } from "../service/auth.service";
import { tokenStore } from "../store/tokenStore";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true)

  const login = async (data: any, access: string) => {
    tokenStore.setAccessToken(access)
    setUser(data);
  };

  const logout = async () => {
    await authService.logout()
    tokenStore.clearAccessToken()
    setUser(null);
  };

  const fetchProfile = async () => {
    
    try {
      const res = await profileService.getProfile()
      setUser(res.data)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);