import { API_BASE_URL } from "./apiConfig";

export interface User {
    username: string;
    email: string;
}

export interface LoginResponse {
    access_token: string;
    token_type: string;
}

export const userService = {
    async register(username: string, email: string, password: string): Promise<any> {
        const res = await fetch(`${API_BASE_URL}/users/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password }),
        });
        if (!res.ok) throw new Error("Registration failed");
        return res.json();
    },

    async login(email: string, password: string): Promise<LoginResponse> {
        const res = await fetch(`${API_BASE_URL}/users/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        if (!res.ok) throw new Error("Login failed");
        return res.json();
    },

    // Helper to get headers with token
    getAuthHeaders(): Record<string, string> {
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
        return token ? { "Authorization": `Bearer ${token}` } : {};
    }
};
