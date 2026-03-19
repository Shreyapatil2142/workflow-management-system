'use client';
import { useAuthStore } from '@/store/authStore';

export default function DashboardIndex() {
    const { user } = useAuthStore();

    if (!user) return null;

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
            <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
                <p className="text-gray-600 text-lg">
                    Hello <span className="font-semibold text-gray-800">{user.name}</span>, welcome to the Workflow Management System.
                </p>
                <p className="text-gray-600 mt-4">
                    You are logged in as a <strong>{user.role}</strong>. Use the sidebar on the left to navigate to your role-specific tools and dashboards.
                </p>
            </div>
        </div>
    );
}
