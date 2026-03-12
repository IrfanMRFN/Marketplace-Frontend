import axios from 'axios';
import type { LoginRequest, AuthResponse } from '../types/Auth';

const API_URL = 'http://localhost:5266/api/auth';

export const authService = {

    // Login Network Call
    login: async (credential: LoginRequest): Promise<AuthResponse> => {
        // POST request, sending email and password in the body
        const response = await axios.post<AuthResponse>(`${API_URL}/login`, credential);

        // If the backend responded with a token, save it in the browser
        if (response.data.token) {
            localStorage.setItem('marketplace_token', response.data.token);
        }

        return response.data;
    },

    // Logout
    logout: () => {
        localStorage.removeItem('marketplace_token');
    },

    // Helper to grab the token
    getToken: (): string | null => {
        return localStorage.getItem('marketplace_token');
    }
}