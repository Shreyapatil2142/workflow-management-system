'use client';
import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';

export default function AuthProvider({ children }) {
    const { initialize } = useAuthStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        initialize();
        setMounted(true);
    }, [initialize]);

    if (!mounted) return null; // Avoid hydration mismatch

    return <>{children}</>;
}
