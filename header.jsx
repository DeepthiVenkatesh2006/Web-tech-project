import React from 'react';
import { Bus, LogOut, User, Info } from 'lucide-react';

export default function Header({ user }) {
  return (
    <header className="bg-slate-800 text-white px-4 py-3 flex items-center justify-between shadow-lg sm:px-6">
      <div className="flex items-center gap-3">
        <div className="bg-orange-500 p-2 rounded-lg">
          <Bus className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold">MoveSmart</h1>
          <p className="text-xs opacity-80">Karnataka Transit</p>
        </div>
      </div>
      <div className="flex items-center gap-3 sm:gap-4">
        {user ? (
          <span className="text-sm hidden sm:flex items-center gap-2">
            <User className="w-4 h-4 opacity-80" />
            {user.username}
          </span>
        ) : (
          <span className="text-sm hidden sm:block">Guest</span>
        )}
        <button className="text-sm flex items-center gap-1 opacity-80 hover:opacity-100">
          <Info className="w-4 h-4" /> <span className="hidden sm:block">About</span>
        </button>
        <button className="flex items-center gap-1 text-sm opacity-80 hover:opacity-100">
          <LogOut className="w-4 h-4" /> <span className="hidden sm:block">Logout</span>
        </button>
      </div>
    </header>
  );
}