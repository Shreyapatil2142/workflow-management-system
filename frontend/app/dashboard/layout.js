'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import { useAuthStore } from '@/store/authStore';

export default function DashboardLayout({ children }) {
    const { user } = useAuthStore();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (!localStorage.getItem('token')) {
            router.push('/login');
        }
    }, [router]);

    if (!mounted) return null;
    if (!user) return null;

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden text-gray-900">
            <Sidebar />
            <div className="flex flex-col flex-1 overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
