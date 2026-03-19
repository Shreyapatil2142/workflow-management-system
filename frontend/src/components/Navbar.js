'use client';
import { useAuthStore } from '@/store/authStore';

export default function Navbar() {
    const { user } = useAuthStore();

    if (!user) return null;

    return (
        <header className="bg-white border-b border-gray-200 relative z-10 sticky top-0">
            <div className="flex justify-between items-center h-16 px-8">
                <h1 className="text-lg font-semibold text-gray-800">Welcome, {user.name}</h1>
                <div className="flex items-center space-x-4">
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {user.role}
                    </span>
                </div>
            </div>
        </header>
    );
}
