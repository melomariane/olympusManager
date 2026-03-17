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
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { id: "/", icon: Home, label: "Dashboard" },
    { id: "/projetos", icon: FolderKanban, label: "Projetos" },
    { id: "/cronograma", icon: Calendar, label: "Cronograma" },
    { id: "/ped", icon: TrendingUp, label: "P&D - Aportes" },
    { id: "/financeiro", icon: DollarSign, label: "Financeiro" },
    { id: "/colaboradores", icon: Users, label: "Colaboradores" },
    { id: "/upload", icon: Upload, label: "Upload Documentos" },
  ];

  return (
    <div className="flex h-screen w-52 flex-col bg-[#1A1A1A] text-white">
      {/* Logo */}
      <div className="flex h-24 items-center justify-center border-b border-[#2c2c2c]">
        <img
          src="/iconeO.png"
          alt="Logo"
          className="w-auto object-contain"
          style={{ height: "100px" }}
        />
      </div>

      {/* Menu */}
      <nav className="flex-1 px-3 py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.id;

          return (
            <Link
              key={item.id}
              href={item.id}
              className={`mb-1 flex w-full items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 ${
                isActive
                  ? "bg-[#16a34a] text-white"
                  : "text-[#bdc3c7] hover:bg-[#0f3f2e] hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}