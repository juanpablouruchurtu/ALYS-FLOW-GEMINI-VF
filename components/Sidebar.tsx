
import React from 'react';
import { Logo } from './Logo';
import { LayoutDashboard, ReceiptText, Tags, UserCircle, LogOut } from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  activeView: View;
  onViewChange: (view: View) => void;
  onLogout: () => void;
  userName: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, onLogout, userName }) => {
  const menuItems = [
    { id: 'dashboard' as View, label: 'Resumen', icon: LayoutDashboard },
    { id: 'transactions' as View, label: 'Movimientos', icon: ReceiptText },
    { id: 'categories' as View, label: 'Categorías', icon: Tags },
    { id: 'profile' as View, label: 'Mi Perfil', icon: UserCircle },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 h-screen bg-obsidian border-r border-white/5 fixed left-0 top-0 z-50 p-8">
        <div className="mb-12">
          <Logo />
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group ${
                  isActive 
                    ? 'bg-crimson text-white shadow-[0_10px_20px_rgba(207,32,46,0.2)]' 
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform ${isActive ? '' : 'group-hover:scale-110'}`} />
                <span className="font-semibold">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-8 border-t border-white/5 space-y-4">
          <div className="px-4">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-2">Usuario</p>
            <p className="font-semibold text-white truncate">{userName}</p>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-gray-500 hover:text-crimson hover:bg-crimson/5 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-semibold">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-charcoal/90 backdrop-blur-2xl border-t border-white/10 z-50 px-4 py-2 flex items-center justify-around pb-safe">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
                isActive ? 'text-crimson' : 'text-gray-500'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
