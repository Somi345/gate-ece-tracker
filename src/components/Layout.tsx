import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, BookOpen, Calculator, FileText, 
  BarChart2, BookX, History, Activity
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

  return (
    <div className="flex min-h-screen bg-dark-900 text-slate-200">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-dark-800 border-r border-slate-700/50 flex flex-col fixed h-screen overflow-y-auto z-10">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
            <BookOpen className="text-primary-500" />
            GATE ECE
          </h1>
          <p className="text-slate-400 text-sm mt-1">Master Tracker</p>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <div className="mb-6">
            <p className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Main Menu</p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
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
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive ? "bg-primary-600/10 text-primary-400" : "text-slate-400 hover:bg-dark-700 hover:text-slate-200"
                  )}
                >
                  <FileText size={16} />
                  <span className="truncate">{subject.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
