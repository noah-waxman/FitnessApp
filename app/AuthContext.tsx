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
} from "./SecureStore";
import { AuthRejectedError, loginUser, refreshAccessToken } from "./api";

const AuthContext = createContext<{
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  session?: string | null;
  isLoading: boolean;
} | null>(null);

export function useSession() {
  const value = use(AuthContext);
  if (!value) {
    throw new Error("useSession must be wrapped in a <SessionProvider />");
  }
  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const result = await refreshAccessToken();
        setSession(result?.accessToken ?? null);
      } catch (e) {
        if (e instanceof AuthRejectedError) {
          await deleteAccessToken();
          await deleteRefreshToken();
          setSession(null);
        } else {
          setSession(await getAccessToken());
        }
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { accessToken, refreshToken } = await loginUser({ email, password });
    await saveAccessToken(accessToken);
    await saveRefreshToken(refreshToken);
    setSession(accessToken);
  };

  const signOut = async () => {
    try {
      await deleteAccessToken();
      await deleteRefreshToken();
    } finally {
      setSession(null);
    }
  };

  return (
    <AuthContext.Provider value={{ signIn, signOut, session, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
