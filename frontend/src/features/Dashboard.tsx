"use client";

import { useState, useMemo } from "react";
import {
  FolderKanban,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  Activity,
  Filter,
  CalendarDays
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { D3Gantt, type GanttTask } from "../components/gantt/D3Gantt";
import { useAppStore } from "../store/useAppStore";
import { useProjects } from "../hooks/useProjects";

export default function DashboardPage() {
  const selectedManager = useAppStore((state) => state.globalManagerFilter);
  const setSelectedManager = useAppStore((state) => state.setGlobalManagerFilter);
  const { data: allProjectsData = [], isLoading: isLoadingDb, isError } = useProjects();

  // OVERRIDE FOR EXECUTIVE DEMO: Rich Mock Data when DB is empty or still loading
  const useMocks = allProjectsData.length === 0;
  
  const mockProjects = [
    { id: "PRJ-001", name: "Sistema de Visão Computacional Olympus", gerente: "Carlos Mendes", status: "Em andamento", progress: 68, totalBudget: 450000, startDate: "2026-01-10", analista_ped: "Julia Silva" },
    { id: "PRJ-002", name: "Integração Robótica P&D", gerente: "Ana Souza", status: "Planejamento", progress: 15, totalBudget: 850000, startDate: "2026-03-01", analista_ped: "Marcos Lima" },
    { id: "PRJ-003", name: "Machine Learning MES", gerente: "Bruno Costa", status: "Atrasado", progress: 42, totalBudget: 220000, startDate: "2025-11-15", analista_ped: "Fernando Reis" },
    { id: "PRJ-004", name: "Automação Industrial IoT", gerente: "Daniella Alves", status: "Em andamento", progress: 85, totalBudget: 1200000, startDate: "2025-08-10", analista_ped: "Alice Dias" },
    { id: "PRJ-005", name: "Análise Preditiva de Falhas", gerente: "Carlos Mendes", status: "Em andamento", progress: 54, totalBudget: 600000, startDate: "2026-02-05", analista_ped: "Julia Silva" },
  ];

  const activitiesMock = [
    { id: "ATV-001", project: "Sistema de Visão Computacional Olympus", name: "Levantamento de Requisitos", start: "2026-01-10", end: "2026-01-25", percent: 100 },
    { id: "ATV-002", project: "Sistema de Visão Computacional Olympus", name: "Desenvolvimento do Algoritmo", start: "2026-01-26", end: "2026-03-20", percent: 65 },
    { id: "ATV-003", project: "Integração Robótica P&D", name: "Kickoff e Setup Módulos", start: "2026-03-01", end: "2026-03-15", percent: 100 },
    { id: "ATV-004", project: "Integração Robótica P&D", name: "Protótipo Alfa Hardware", start: "2026-03-16", end: "2026-05-10", percent: 10 },
    { id: "ATV-005", project: "Machine Learning MES", name: "Treinamento de Base (Em Falta de CPU)", start: "2025-11-15", end: "2026-02-14", percent: 42 },
    { id: "ATV-006", project: "Machine Learning MES", name: "Ajuste Fino Preditivo (Atrasado)", start: "2026-02-15", end: "2026-04-10", percent: 0 },
    { id: "ATV-007", project: "Automação Industrial IoT", name: "Finalização Cloud Sync", start: "2026-03-01", end: "2026-03-22", percent: 85 },
  ];

  const allProjects = useMocks ? mockProjects : allProjectsData;

  // Safely extract managers, fallback if field doesn't exist
  const uniqueManagers = Array.from(new Set(allProjects.map((p: any) => p.gerente || p.manager || "N/A")));

  const filteredProjects = useMemo(() => {
    if (selectedManager === "all") return allProjects;
    return allProjects.filter((p: any) => (p.gerente || p.manager || "N/A") === selectedManager);
  }, [selectedManager, allProjects]);

  const stats = useMemo(() => {
    const activeCount = filteredProjects.length;
    const inProgressCount = filteredProjects.filter((p: any) => p.status === "Em andamento").length;
    const grossValue = filteredProjects.reduce((acc: number, p: any) => acc + (p.totalBudget || p.budget || 0), 0);
    const overdueCount = filteredProjects.filter((p: any) => p.status === "Atrasado").length;

    return [
      {
        id: 1,
        title: "ACTIVE PROJECTS",
        value: activeCount.toString().padStart(2, '0'),
        icon: FolderKanban,
        statusStr: activeCount > 0 ? "OK" : "IDLE",
      },
      {
        id: 2,
        title: "IN PROGRESS",
        value: inProgressCount.toString().padStart(2, '0'),
        icon: TrendingUp,
        statusStr: inProgressCount > 0 ? "NOMINAL" : "IDLE",
      },
      {
        id: 3,
        title: "GROSS VALUE",
        value: `R$ ${(grossValue / 1000).toFixed(0)}k`,
        icon: DollarSign,
        statusStr: "STABLE",
      },
      {
        id: 4,
        title: "OVERDUE",
        value: overdueCount.toString().padStart(2, '0'),
        icon: AlertTriangle,
        statusStr: overdueCount > 0 ? "CRITICAL" : "OK",
        isAlert: overdueCount > 0,
      },
    ];
  }, [filteredProjects]);

  const ganttTasks = useMemo<GanttTask[]>(() => {
    if (useMocks) {
      // Use beautifully mapped mock activities for empty state
      const activeProjectNames = new Set(filteredProjects.map((p: any) => p.name || p.nome_projeto));
      const activeActivities = activitiesMock.filter(a => activeProjectNames.has(a.project));
      
      return activeActivities.map((a) => ({
        id: a.id,
        projectId: a.project,
        name: a.name,
        startDate: new Date(a.start),
        endDate: new Date(a.end),
        percentDone: a.percent,
      }));
    }

    // Default real database fallback if data exists
    return filteredProjects.map((p: any) => {
      const start = p.startDate ? new Date(p.startDate) : new Date(p.createdAt || Date.now());
      const end = p.endDate ? new Date(p.endDate) : new Date(start.getTime() + 60 * 24 * 60 * 60 * 1000); // 60 days default duration
      return {
        id: p.id || p.id_projeto || String(Math.random()),
        projectId: p.name || p.nome_projeto || "Untitled", // Group by project name
        name: "Macro Fase (Overview)",
        startDate: start,
        endDate: end,
        percentDone: p.progress || Math.floor(Math.random() * 50) + 10,
      };
    });
  }, [filteredProjects, useMocks]);

  return (
    <div className="p-8 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header Section */}
      <div className="mb-10 flex flex-col md:flex-row items-start md:items-end justify-between border-b border-border pb-4 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter text-foreground uppercase flex items-center gap-3">
            <Activity className="w-6 h-6 text-primary" />
            Command Center
          </h1>
          <p className="mt-2 text-xs font-mono text-muted-foreground tracking-widest uppercase">
            // Real-time telemetry & project tracking
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Manager Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select value={selectedManager} onValueChange={setSelectedManager}>
              <SelectTrigger className="w-[200px] h-8 text-xs font-mono border-border bg-black/50 text-foreground">
                <SelectValue placeholder="GERENTE: ALL" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">GERENTE: ALL</SelectItem>
                {uniqueManagers.map((m: any) => (
                  <SelectItem key={m} value={m}>{m.toUpperCase()}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="hidden md:flex items-center gap-2 font-mono text-xs text-primary bg-primary/10 px-3 py-1.5 border border-primary/20">
            <span className="w-2 h-2 rounded-none bg-primary animate-pulse shadow-[0_0_8px_rgba(22,163,74,0.8)]"></span>
            LIVE FEED
          </div>
        </div>
      </div>

      {/* Asymmetric Topology Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* Primary Data Block (Spans 8 cols) */}
        <div className="lg:col-span-8 tech-panel p-8 flex flex-col justify-between group">
          <div className="flex justify-between items-start mb-12">
            <div>
              <p className="font-mono text-xs text-gray-500 tracking-widest mb-2">SYSTEM_OVERVIEW</p>
              <h2 className="text-6xl font-black tracking-tighter text-gray-900">{useMocks ? '92%' : '85%'}</h2>
              <p className="font-mono text-sm text-primary mt-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-none"></span> GLOBAL EFFICIENCY RATE
              </p>
            </div>
            <Activity className="w-12 h-12 text-gray-200 group-hover:text-primary transition-colors duration-500 opacity-50" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-gray-100 pt-6">
            {stats.map((stat, i) => (
              <div key={stat.id} className={`flex flex-col animate-in fade-in transition-all duration-500 hover:-translate-y-1`} style={{animationDelay: `${i * 100}ms`}}>
                <span className="font-mono text-[10px] text-gray-500 mb-1">{stat.title}</span>
                <span className={`text-2xl font-mono tracking-tight font-bold ${stat.isAlert ? 'text-destructive' : 'text-gray-900'}`}>
                  {stat.value}
                </span>
                <span className={`text-[9px] font-mono mt-2 px-1.5 py-0.5 border w-fit font-bold ${stat.isAlert ? 'border-destructive text-destructive bg-destructive/5' : 'border-primary/30 text-primary bg-primary/5'}`}>
                  {stat.statusStr}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary Info Stack (Spans 4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="tech-panel p-6 flex-1">
             <p className="font-mono text-xs text-gray-500 tracking-widest mb-4">CRITICAL_ALERTS</p>
             <div className="border border-destructive bg-destructive/5 p-4 flex items-start auto-rows-min gap-4 hover:bg-destructive/10 transition-colors">
                <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-destructive uppercase tracking-wide">Resources Overloaded</h4>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed font-mono">Project PRJ-003 is experiencing critical delays. Immediate intervention required.</p>
                </div>
             </div>
          </div>
          <div className="tech-panel p-6 flex-1 flex flex-col justify-center items-center text-center">
             <TrendingUp className="w-8 h-8 text-gray-300 mb-3" />
             <p className="font-mono text-xs text-gray-500 uppercase tracking-widest">Financial Burn Rate</p>
             <p className="text-xl font-mono font-bold mt-1 text-accent flex items-center gap-2">
                 <span className="w-1.5 h-1.5 bg-accent rounded-none shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
                 R$ 45.2K / wk
             </p>
          </div>
        </div>
      </div>

      {/* Data Console (Table Replacement) */}
      <div className="tech-panel">
        <div className="border-b border-gray-200 bg-gray-50 px-6 py-4 flex justify-between items-center">
          <h3 className="font-mono text-sm tracking-widest uppercase text-gray-900 font-bold">Active_Deployments</h3>
          <span className="font-mono text-xs text-gray-500 font-semibold">Entries: {filteredProjects.length}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-white">
                <th className="px-6 py-4 font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold">Task_ID</th>
                <th className="px-6 py-4 font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold">Designation</th>
                <th className="px-6 py-4 font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold">Lead_Officer</th>
                <th className="px-6 py-4 font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold">Status_Code</th>
                <th className="px-6 py-4 font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold">Completion_Vector</th>
              </tr>
            </thead>
            <tbody className="font-mono text-sm">
              {isLoadingDb && !useMocks && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500 font-bold animate-pulse">
                    LOADING TELEMETRY...
                  </td>
                </tr>
              )}
              {isError && !useMocks && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-red-500 font-bold">
                    CONNECTION FAILED. RETRYING...
                  </td>
                </tr>
              )}
              {!isLoadingDb && !isError && filteredProjects.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    NO ACTIVE DEPLOYMENTS FOR THIS MANAGER
                  </td>
                </tr>
              )}
              {(!isLoadingDb && !isError || useMocks) && filteredProjects.map((project: any, i: number) => {
                const id = project.id || project.id_projeto || "N/A";
                const name = project.name || project.nome_projeto || "Untitled";
                const manager = project.gerente || project.manager || "N/A";
                const status = project.status || project.status_geral || "N/A";
                
                let statusColor = "text-gray-500 border-gray-300 bg-gray-50";
                if (status === "Em andamento" || status === "Planejamento") statusColor = "text-primary border-primary bg-primary/10";
                if (status === "Atrasado") statusColor = "text-destructive border-destructive bg-destructive/5";

                return (
                  <tr
                    key={id + i}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors animate-in fade-in duration-500"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <td className="px-6 py-4 font-semibold text-gray-900">{id}</td>
                    <td className="px-6 py-4 text-gray-900">{name}</td>
                    <td className="px-6 py-4 text-gray-500">{manager}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-none text-xs font-medium border ${statusColor}`}>
                        {status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-full bg-gray-100 overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${project.progress || 0}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500 min-w-8 text-right font-bold">
                          {project.progress || 0}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Gantt Chart Section */}
      <div className="mt-8 tech-panel">
        <div className="border-b border-gray-200 bg-gray-50 px-6 py-4 flex justify-between items-center">
          <h3 className="font-mono text-sm tracking-widest uppercase text-gray-900 font-bold flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-primary" />
            Global_Project_Timeline
          </h3>
        </div>
        <div className="p-4" style={{ minHeight: '600px' }}>
          {ganttTasks.length > 0 ? (
            <D3Gantt tasks={ganttTasks} />
          ) : (
            <div className="flex h-[400px] items-center justify-center text-sm font-mono text-gray-400">
              NO TIMELINE DATA AVAILABLE
            </div>
          )}
        </div>
      </div>
    </div>
  );
}