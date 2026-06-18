import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, BookOpen, Calculator, FileText, 
  BarChart2, BookX, History, Activity, Menu, X
} from "lucide-react";
import { cn } from "../lib/utils";
import { SUBJECTS } from "../data/constants";

const navItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "PYQ Zone", path: "/pyq", icon: History },
  { name: "Formula Book", path: "/formula", icon: Calculator },
  { name: "Mock Analysis", path: "/mock", icon: BarChart2 },
  { name: "Revision Tracker", path: "/revision", icon: Activity },
  { name: "Mistake Notebook", path: "/mistakes", icon: BookX },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex min-h-screen bg-dark-900 text-slate-200">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-dark-800 border-b border-slate-700/50 flex items-center justify-between px-4 z-20">
        <h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
          <BookOpen className="text-primary-500" size={24} />
          GATE ECE
        </h1>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-slate-400 hover:text-white transition-colors"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-sm"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "w-64 flex-shrink-0 bg-dark-800 border-r border-slate-700/50 flex flex-col fixed h-screen overflow-y-auto z-30 transition-transform duration-300 ease-in-out",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 hidden md:block">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
            <BookOpen className="text-primary-500" />
            GATE ECE
          </h1>
          <p className="text-slate-400 text-sm mt-1">Master Tracker</p>
        </div>
        
        {/* Mobile sidebar header adjustment */}
        <div className="p-6 md:hidden flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-indigo-400 bg-clip-text text-transparent">Menu</h1>
          </div>
          <button onClick={closeSidebar} className="text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1 pb-8">
          <div className="mb-6">
            <p className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Main Menu</p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeSidebar}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive ? "bg-primary-600/10 text-primary-400" : "text-slate-400 hover:bg-dark-700 hover:text-slate-200"
                  )}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div>
            <p className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Subjects</p>
            {SUBJECTS.map((subject) => {
              const path = `/subject/${subject.id}`;
              const isActive = location.pathname === path;
              return (
                <Link
                  key={subject.id}
                  to={path}
                  onClick={closeSidebar}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive ? "bg-primary-600/10 text-primary-400" : "text-slate-400 hover:bg-dark-700 hover:text-slate-200"
                  )}
                >
                  <FileText size={16} className="flex-shrink-0" />
                  <span className="truncate">{subject.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 pt-20 md:p-8 md:pt-8 w-full overflow-x-hidden">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
