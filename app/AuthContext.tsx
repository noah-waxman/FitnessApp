import {
  createContext,
  PropsWithChildren,
  use,
  useEffect,
  useState,
} from "react";
import {
  deleteAccessToken,
  getAccessToken,
  saveAccessToken,
  saveRefreshToken,
  deleteRefreshToken,
  getRefreshToken,
} from "./SecureStore";
import { AuthRejectedError, loginUser, me, refreshAccessToken } from "./api";
import { AppState } from "react-native";

export interface User {
  id: number;
  email: string;
}

const AuthContext = createContext<{
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
} | null>(null);

export function useSession() {
  const value = use(AuthContext);
  if (!value) {
    throw new Error("useSession must be wrapped in a <SessionProvider />");
  }
  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [hasTokens, setHasTokens] = useState(false);

  const isAuthenticated = hasTokens;

  useEffect(() => {
    async function load() {
      try {
        const refreshToken = await getRefreshToken();

        if (refreshToken === null) return; // not signed in
        setHasTokens(true);
        const result = await me();
        setUser({ id: result.id, email: result.email });
      } catch (e) {
        if (e instanceof AuthRejectedError) {
          await deleteAccessToken();
          await deleteRefreshToken();
          setHasTokens(false);
          setUser(null);
        }
      } finally {
        setIsLoading(false);
      }
    }
    load();

    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") load();
    });
    return () => sub.remove();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { accessToken, refreshToken } = await loginUser({ email, password });
    await saveAccessToken(accessToken);
    await saveRefreshToken(refreshToken);
    setHasTokens(true);
    const result = await me();
    setUser({ id: result.id, email: result.email });
  };

  const signOut = async () => {
    setUser(null);
    setHasTokens(false);
    await deleteAccessToken();
    await deleteRefreshToken();
  };

  return (
    <AuthContext.Provider
      value={{ signIn, signOut, isAuthenticated, isLoading, user }}
    >
      {children}
    </AuthContext.Provider>
  );
}
