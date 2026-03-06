"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/src/lib/utils";
import {
  LayoutDashboard,
  CreditCard,
  ArrowLeftRight,
  Wallet,
  Users,
  Bell,
  UserCircle,
  HeadphonesIcon,
  LogOut,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Inicio", icon: LayoutDashboard },
  { href: "/dashboard/accounts", label: "Cuentas", icon: Wallet },
  { href: "/dashboard/transactions", label: "Movimientos", icon: ArrowLeftRight },
  { href: "/dashboard/cards", label: "Tarjetas", icon: CreditCard },
  { href: "/dashboard/beneficiaries", label: "Beneficiarios", icon: Users },
  { href: "/dashboard/notifications", label: "Notificaciones", icon: Bell },
  { href: "/dashboard/profile", label: "Perfil", icon: UserCircle },
  { href: "/dashboard/support", label: "Soporte", icon: HeadphonesIcon },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-primary flex flex-col z-20">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-primary-400/30">
        <span className="text-white text-xl font-bold tracking-tight">
          Test<span className="text-accent-500 text-blue-400">Bank</span>
        </span>
        <p className="text-primary-200 text-xs mt-0.5 text-blue-200">Banca Digital</p>
      </div>

      {/* Navegación */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-white/15 text-white"
                  : "text-blue-200 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Cerrar sesión */}
      <div className="px-3 py-4 border-t border-primary-400/30">
        <Link
          href="/login"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-blue-200 hover:bg-white/10 hover:text-white transition-colors w-full"
        >
          <LogOut size={18} />
          Cerrar sesión
        </Link>
      </div>
    </aside>
  );
}
