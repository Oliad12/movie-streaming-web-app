'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Users, Film, CreditCard, Star, LayoutDashboard } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
  { name: 'Users', icon: Users, href: '/admin/users' },
  { name: 'Media', icon: Film, href: '/admin/media' },
  { name: 'Subscriptions', icon: Star, href: '/admin/subscriptions' },
  { name: 'Payments', icon: CreditCard, href: '/admin/payments' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 hidden md:flex flex-col bg-neutral-900 border-r border-gray-800">
      <div className="p-4 text-xl font-semibold text-center border-b border-gray-700">
        Admin Panel
      </div>

      <nav className="flex-1 px-2 py-4 space-y-2">
        {navItems.map(({ name, icon: Icon, href }) => (
          <Link
            key={name}
            href={href}
            className={`flex items-center gap-3 px-4 py-2 rounded-md transition ${
              pathname === href
                ? 'bg-neutral-800 text-white font-semibold'
                : 'hover:bg-neutral-800 text-gray-300'
            }`}
          >
            <Icon className="w-5 h-5" />
            {name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
