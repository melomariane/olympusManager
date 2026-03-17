"use client";

import { Search, Plus, Bell, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Header() {
  return (
    <header className="border-b border-[#34495e] bg-[#1A1A1A] px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="max-w-xl flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

            <Input
              type="text"
              placeholder="Buscar projetos, documentos..."
              className="border-[#22C55E] bg-[#FFFFFF] pl-10 text-black placeholder:text-gray-400 focus-visible:ring-[#22c55e]"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* <Button className="bg-[#16a34a] text-white hover:bg-[#49B265]">
            <Plus className="mr-2 h-4 w-4" />
            Novo Projeto
          </Button> */}

          <Button
            variant="ghost"
            size="icon"
            className="relative text-white hover:bg-[#16a34a]"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-[#16a34a]"
          >
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
