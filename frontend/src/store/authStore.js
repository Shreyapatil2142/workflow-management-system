import { create } from 'zustand';

export const useAuthStore = create((set) => ({
    user: null,
    token: null,
    login: (userData, token) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        set({ user: userData, token });
    },
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        set({ user: null, token: null });
    },
    initialize: () => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            const user = localStorage.getItem('user');
            if (token && user) {
                set({ user: JSON.parse(user), token });
            }
        }
    }
}));
