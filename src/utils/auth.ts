export const TOKEN_KEY = "token";

// Save token after login
export const setToken = (token: string) => {
    localStorage.setItem(TOKEN_KEY, token);
};

// Get stored token
export const getToken = (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
};

// Remove token on logout
export const clearToken = () => {
    localStorage.removeItem(TOKEN_KEY);
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
    return !!localStorage.getItem(TOKEN_KEY);
};
