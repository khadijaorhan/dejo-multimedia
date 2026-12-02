import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import {
  AuthenticationError,
  fetchCurrentUser,
  loginUser,
  registerUser,
  type AuthUser,
} from '../services/authApi';

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    fullName: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
  updateUser: (updatedUser: AuthUser) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

const TOKEN_KEY = 'dejo-auth-token';

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [token, setToken] = useState<string | null>(
    () => sessionStorage.getItem(TOKEN_KEY)
  );

  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const currentUser = await fetchCurrentUser(token);

        if (active) {
          setUser(currentUser);
        }
      } catch (error) {
        if (!active) {
          return;
        }

        setUser(null);

        if (error instanceof AuthenticationError) {
          sessionStorage.removeItem(TOKEN_KEY);
          setToken(null);
        } else {
          console.error(
            'Unable to restore Dejo session:',
            error
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void restoreSession();

    return () => {
      active = false;
    };
  }, [token]);

  const login = useCallback(
    async (email: string, password: string) => {
      const response = await loginUser({ email, password });

      sessionStorage.setItem(
        TOKEN_KEY,
        response.access_token
      );

      setToken(response.access_token);
      setUser(response.user);
      setLoading(false);
    },
    []
  );

  const register = useCallback(
    async (
      fullName: string,
      email: string,
      password: string
    ) => {
      const response = await registerUser({
        full_name: fullName,
        email,
        password,
      });

      sessionStorage.setItem(
        TOKEN_KEY,
        response.access_token
      );

      setToken(response.access_token);
      setUser(response.user);
      setLoading(false);
    },
    []
  );

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    setLoading(false);
  }, []);

  const updateUser = useCallback((updatedUser: AuthUser) => {
    setUser(updatedUser);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return context;
}