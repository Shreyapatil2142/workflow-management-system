'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Home, PlusCircle, CheckCircle, Package, User, LogOut } from 'lucide-react';

export default function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuthStore();

    if (!user) return null;

    const links = [
        { name: 'Dashboard', href: '/dashboard', icon: Home, roles: ['DIRECTOR', 'MARKETING', 'DESIGNER', 'MANUFACTURER', 'CUSTOMER'] },
        { name: 'Create Product', href: '/dashboard/marketing/create', icon: PlusCircle, roles: ['MARKETING'] },
        { name: 'Approvals', href: '/dashboard/director/approvals', icon: CheckCircle, roles: ['DIRECTOR'] },
        { name: 'My Products', href: '/dashboard/customer/products', icon: Package, roles: ['CUSTOMER'] },
        { name: 'Designs', href: '/dashboard/designer/designs', icon: Package, roles: ['DESIGNER'] },
        { name: 'Manufacturing', href: '/dashboard/manufacturer/jobs', icon: Package, roles: ['MANUFACTURER'] },
    ];

    const filteredLinks = links.filter((link) => link.roles.includes(user.role));

    return (
        <aside className="w-64 bg-gray-900 flex-shrink-0 text-white flex flex-col min-h-screen sticky top-0">
            <div className="p-6 text-2xl font-bold border-b border-gray-800">
                Workflow
            </div>
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {filteredLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                        <Link key={link.name} href={link.href} className="block">
                            <span className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                                <Icon size={20} />
                                <span>{link.name}</span>
                            </span>
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-gray-800">
                <div className="flex items-center space-x-3 mb-4">
                    <User size={20} className="text-gray-400" />
                    <div>
                        <p className="text-sm font-medium">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.role}</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="flex items-center space-x-3 text-red-400 hover:text-red-300 w-full p-2 transition-colors"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}
