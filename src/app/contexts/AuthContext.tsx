import { createContext } from "react";
import type { AuthContextType } from "../lib/types";
import { useEffect, useState } from "react";
import type { User } from "../lib/types";
import { useQuery } from "@tanstack/react-query";
import { communicationProxyService } from "@/services/communication-proxy.service";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async (loginData: {
    email: string;
    password: string;
  }): Promise<void> => {
    console.log(loginData);
  },
  logout: () => {},
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const { data, error, isError, isLoading } = useQuery<User, Error>({
    queryKey: ["auth", "me"],
    queryFn: async () => {
      const user = await communicationProxyService.get<User>({
        url: "auth/me",
      });
      return user as User;
    },
    retry: false,
    refetchOnMount: true,
    refetchOnWindowFocus: false, // optional
  });

  const login = async (loginData: { email: string; password: string }) => {
    await communicationProxyService.post({
      url: "auth/login",
      body: loginData,
    });
  };

  useEffect(() => {
    console.log(isLoading, isError);
    if (data) {
      setUser(data);
      navigate("/app/dashboard");
    }
    if (error) setUser(null);
  }, [data, error]);

  const logout = () => {
    // setUser(null);
    // queryClient.removeQueries({ queryKey: ["auth", "me"] });
    // navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export {
  AuthContext,
  AuthProvider,
}