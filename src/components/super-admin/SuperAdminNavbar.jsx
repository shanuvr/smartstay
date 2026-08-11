import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LogOut, Menu, X, Bell } from 'lucide-react';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  UserCircle, 
  CreditCard, 
  Settings, 
  LifeBuoy
} from 'lucide-react';

const SuperAdminNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/super-admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Properties', path: '/super-admin/properties', icon: <Building2 size={20} /> },
    { name: 'Users', path: '/super-admin/users', icon: <Users size={20} /> },
    { name: 'Finance & Subs', path: '/super-admin/finance', icon: <CreditCard size={20} /> },
    { name: 'Platform Settings', path: '/super-admin/settings', icon: <Settings size={20} /> },
    { name: 'Support Tickets', path: '/super-admin/support', icon: <LifeBuoy size={20} /> },
  ];

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0 shadow-sm relative z-40 w-full">
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden p-1.5 -ml-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu size={22} />
          </button>
          
          <div className="md:hidden">
            <h1 className="text-lg font-bold text-slate-800 tracking-tight">
              SmartStay <span className="font-normal text-slate-500">Admin</span>
            </h1>
          </div>
        </div>

        {/* Right side (Profile / Logout) */}
        <div className="flex items-center gap-4 md:gap-6">
          <button className="relative text-slate-500 hover:text-blue-600 transition-colors p-2 hover:bg-slate-50 rounded-full">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 border-l border-slate-200 pl-4 md:pl-6">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">Super Admin</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Platform Owner</p>
            </div>
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold shadow-sm text-xs md:text-sm">
              SA
            </div>
          </div>
          <button className="text-slate-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full" title="Sign Out">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-[99] md:hidden animate-in fade-in duration-200"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-56 max-w-[70vw] bg-slate-900 text-slate-300 z-[100] md:hidden flex flex-col shadow-2xl animate-in slide-in-from-left duration-250 border-r border-slate-800">
            {/* Drawer Header */}
            <div className="h-14 border-b border-slate-800 flex items-center justify-between px-4 shrink-0">
              <h1 className="text-sm font-bold text-white tracking-tight">
                SmartStay <span className="font-normal text-slate-400">Admin</span>
              </h1>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 text-slate-400 hover:bg-slate-800 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5 custom-scrollbar">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors
                    ${isActive 
                      ? 'bg-blue-600 text-white shadow-xs' 
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }
                  `}
                >
                  {React.cloneElement(item.icon, { size: 16 })}
                  <span className="truncate">{item.name}</span>
                </NavLink>
              ))}
            </div>

            {/* Compact Footer */}
            <div className="p-3 border-t border-slate-800 shrink-0">
              <div className="bg-slate-800/80 rounded-lg p-2.5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <p className="text-[11px] text-slate-300 font-medium truncate">Systems Operational</p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SuperAdminNavbar;
