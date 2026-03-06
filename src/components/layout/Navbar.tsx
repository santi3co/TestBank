"use client";

import { Bell, UserCircle } from "lucide-react";
import { MOCK_USER, MOCK_NOTIFICATIONS } from "@/src/lib/mock-data";

const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.is_read).length;

export function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="text-sm text-gray-500">
        Bienvenido, <span className="text-primary font-semibold">{MOCK_USER.first_name}</span>
      </div>

      <div className="flex items-center gap-4">
        {/* Notificaciones */}
        <button className="relative p-2 text-gray-500 hover:text-primary hover:bg-gray-100 rounded-lg transition-colors">
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 h-4 w-4 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Perfil */}
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded-lg px-2 py-1 transition-colors">
          <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
            <UserCircle size={20} className="text-white" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-800 leading-tight">
              {MOCK_USER.first_name} {MOCK_USER.last_name}
            </p>
            <p className="text-xs text-gray-500 capitalize leading-tight">{MOCK_USER.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
