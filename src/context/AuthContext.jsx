import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  login as loginRequest,
  logout as logoutRequest,
  getCurrentUser,
} from "../api/auth";

// Create the authentication context.
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Currently authenticated customer.
  const [user, setUser] = useState(null);

  // Indicates whether the initial session check is running.
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Check whether the customer has an active session.
   *
   * The backend verifies the HttpOnly authentication cookie.
   */
  const checkAuth = useCallback(async () => {
    try {
      const response = await getCurrentUser();

      // The API returns the authenticated customer.
      setUser(response.user ?? response.data?.user ?? null);
    } catch (error) {
      // A 401 means there is no valid authenticated session.
      if (error.response?.status === 401) {
        setUser(null);
      } else {
        // A network/server error doesn't prove the session is invalid.
        console.error("Unable to verify authentication:", error);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Authenticate a customer using email and password.
   */
  const login = useCallback(async (credentials) => {
    const response = await loginRequest(credentials);

    // Save the authenticated customer in React state.
    const authenticatedUser = response.user ?? response.data?.user ?? null;

    if (!authenticatedUser) {
      throw new Error("Login succeeded but no user data was returned.");
    }

    setUser(authenticatedUser);

    return response;
  }, []);

  /**
   * Log out the current customer.
   */
  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      // Clear local authentication state even if the API request fails.
      setUser(null);
    }
  }, []);

  // Verify the existing session when the application starts.
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Derive authentication status from the user state.
  const isAuthenticated = Boolean(user);

  // Share one stable context value with the application.
  const contextValue = useMemo(
    () => ({
      user,
      isAuthenticated,
      isLoading,
      login,
      logout,
      checkAuth,
    }),
    [user, isAuthenticated, isLoading, login, logout, checkAuth],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

/**
 * Access authentication state and actions from any component.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }

  return context;
};
