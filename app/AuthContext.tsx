import {
  createContext,
  PropsWithChildren,
  use,
  useEffect,
  useState,
} from "react";
import { deleteToken, getToken, saveToken } from "./SecureStore";
import { loginUser } from "./api";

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

  // on app start: read the saved token once
  useEffect(() => {
    async function load() {
      const token = await getToken();
      setSession(token);
      setIsLoading(false);
    }
    load();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { accessToken } = await loginUser({ email, password });
    await saveToken(accessToken);
    setSession(accessToken);
  };

  const signOut = async () => {
    try {
      await deleteToken();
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
