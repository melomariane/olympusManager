/* eslint-disable @next/next/no-img-element */
"use client";

import {
  Home,
  FolderKanban,
  Calendar,
  TrendingUp,
  DollarSign,
  Users,
  Upload,
  Database,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { id: "/", icon: Home, label: "Dashboard" },
    { id: "/projetos", icon: FolderKanban, label: "Projetos" },
    { id: "/entrada", icon: Database, label: "Entrada de Dados" },
  ];

  return (
    <div className="flex h-screen w-64 flex-col bg-background border-r border-border text-foreground">
      {/* Brand Header */}
      <div className="flex h-16 items-center px-6 border-b border-border bg-card">
        <img
          src="/iconeO.png"
          alt="Logo"
          className="w-10 h-10 object-contain mr-3"
        />
        <div className="flex flex-col">
          <span className="font-mono text-sm font-bold tracking-tight text-white leading-tight">OLYMPUS</span>
          <span className="font-mono text-[10px] text-primary tracking-widest uppercase">Manager</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.id;

          return (
            <Link
              key={item.id}
              href={item.id}
              className={`group flex w-full items-center gap-3 px-3 py-2.5 transition-all duration-200 border-l-2 ${
                isActive
                  ? "border-primary bg-primary/10 text-white"
                  : "border-transparent text-muted-foreground hover:bg-secondary hover:text-white hover:border-border"
              }`}
            >
              <Icon className={`h-4 w-4 transition-colors ${isActive ? "text-primary" : "group-hover:text-primary/70"}`} />
              <span className={`text-sm ${isActive ? "font-semibold" : ""}`}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      
      {/* System Status Footer */}
      <div className="p-4 border-t border-border bg-card/50">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <div className="w-1.5 h-1.5 bg-primary shadow-[0_0_8px_rgba(22,163,74,0.8)] motion-safe:animate-pulse"></div>
          SYSTEM_ONLINE
        </div>
      </div>
    </div>
  );
}