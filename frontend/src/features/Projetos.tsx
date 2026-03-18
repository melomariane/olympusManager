"use client";

import { useState, useMemo } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Plus, Edit, Trash2, Filter, LayoutDashboard, CalendarDays, FlaskConical, DollarSign, Users } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "../components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { Cronograma } from "./Cronograma";
import { PeD } from "./PeD";
import { Financeiro } from "./Financeiro";
import { Colaboradores } from "./Colaboradores";
import { useAppStore } from "../store/useAppStore";
import { useProjects, useCreateProject } from "../hooks/useProjects";
import { useClients } from "../hooks/useClients";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const projectSchema = z.object({
  name: z.string().min(3, "Nome do projeto deve ter no mínimo 3 caracteres"),
  description: z.string().optional(),
  clientId: z.string().min(1, "Selecione um cliente"),
  status: z.string(),
  startDate: z.string().min(1, "Data de início obrigatória"),
  endDate: z.string().optional(),
  totalBudget: z.string().min(1, "Orçamento obrigatório"),
  manager: z.string().min(3, "Insira o nome do gerente"),
  analistPed: z.string().optional(),
});

type ProjectFormData = z.infer<typeof projectSchema>;

export function Projetos() {
  const [showForm, setShowForm] = useState(false);
  const selectedManager = useAppStore((state) => state.globalManagerFilter);
  const setSelectedManager = useAppStore((state) => state.setGlobalManagerFilter);
  const [activeProject, setActiveProject] = useState<any | null>(null);

  const { data: allProjectsData = [], isLoading, isError } = useProjects();
  const { data: clientsData = [] } = useClients();
  const createProjectMutation = useCreateProject();

  const useMocks = allProjectsData.length === 0;

  const mockProjects = [
    { 
      id: "PRJ-001", 
      name: "Sistema de Visão Computacional Olympus", 
      manager: "Carlos Mendes", 
      status: "Em andamento", 
      progress: 68, 
      totalBudget: 450000, 
      startDate: "2026-01-10", 
      analistPed: "Julia Silva",
      description: "Implementação de redes neurais para detecção de falhas em tempo real na linha de produção.",
    },
    { 
      id: "PRJ-002", 
      name: "Integração Robótica P&D", 
      manager: "Ana Souza", 
      status: "Planejamento", 
      progress: 15, 
      totalBudget: 850000, 
      startDate: "2026-03-01", 
      analistPed: "Marcos Lima",
      description: "Desenvolvimento de braços robóticos colaborativos com feedback tátil de alta precisão.",
    },
    { 
      id: "PRJ-003", 
      name: "Machine Learning MES", 
      manager: "Bruno Costa", 
      status: "Atrasado", 
      progress: 42, 
      totalBudget: 220000, 
      startDate: "2025-11-15", 
      analistPed: "Fernando Reis",
      description: "Otimização de agendamento de produção baseado em modelos preditivos de demanda.",
    },
  ];

  const allProjects = useMocks ? mockProjects : allProjectsData;

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      status: "Planejamento",
      totalBudget: "0",
    }
  });

  const onSubmit: SubmitHandler<ProjectFormData> = (data) => {
    const payload = { 
      ...data, 
      totalBudget: Number(data.totalBudget)
    };
    createProjectMutation.mutate(payload, {
      onSuccess: () => {
        setShowForm(false);
        reset();
      }
    });
  };


  const uniqueManagers = Array.from(new Set(allProjects.map((p: any) => p.gerente || p.manager || "N/A")));

  const filteredProjects = useMemo(() => {
    if (selectedManager === "all") return allProjects;
    return allProjects.filter((p: any) => (p.gerente || p.manager || "N/A") === selectedManager);
  }, [selectedManager, allProjects]);

  return (
    <div className="p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Gestão de Projetos
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Controle centralizado: Selecione um projeto para gerenciar seus dados.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <Select value={selectedManager} onValueChange={setSelectedManager}>
                <SelectTrigger className="w-[200px] bg-white border-gray-300 text-gray-900">
                  <SelectValue placeholder="GERENTE: ALL" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">GERENTE: ALL</SelectItem>
                  {uniqueManagers.map((m: any) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              className="bg-[#16a34a] hover:bg-[#49B265]"
              onClick={() => setShowForm(!showForm)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Novo Projeto
            </Button>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-6 border-gray-200 bg-white rounded-none border-t-4 border-t-primary shadow-sm animate-in fade-in slide-in-from-top-4">
            <div className="p-6">
              <h3 className="mb-6 font-mono text-lg font-bold uppercase tracking-widest text-gray-900 border-b border-gray-100 pb-4">
                Deploy New Project
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="nome_projeto" className="text-xs font-bold text-gray-500 uppercase tracking-widest">Nome do Projeto</Label>
                    <Input id="nome_projeto" placeholder="Ex: Sistema ERP" className="rounded-none border-gray-300 focus-visible:ring-primary h-12" {...register("name")} />
                    {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="id_cliente" className="text-xs font-bold text-gray-500 uppercase tracking-widest">Cliente</Label>
                    <Select onValueChange={(val) => register("clientId").onChange({ target: { value: val, name: "clientId" } })}>
                      <SelectTrigger id="id_cliente" className="rounded-none border-gray-300 h-12">
                        <SelectValue placeholder="Selecione um cliente" />
                      </SelectTrigger>
                      <SelectContent>
                        {clientsData.map((client: any) => (
                          <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.clientId && <p className="text-red-500 text-xs">{errors.clientId.message}</p>}
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="descricao" className="text-xs font-bold text-gray-500 uppercase tracking-widest">Descrição e Metas (Opcional)</Label>
                    <Input id="descricao" placeholder="Objetivo principal..." className="rounded-none border-gray-300 focus-visible:ring-primary h-12" {...register("description")} />
                    {errors.description && <p className="text-red-500 text-xs">{errors.description.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="data_inicio" className="text-xs font-bold text-gray-500 uppercase tracking-widest">Data de Início</Label>
                    <Input id="data_inicio" type="date" className="rounded-none border-gray-300 focus-visible:ring-primary h-12" {...register("startDate")} />
                    {errors.startDate && <p className="text-red-500 text-xs">{errors.startDate.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="orcamento" className="text-xs font-bold text-gray-500 uppercase tracking-widest">Orçamento Previsto (R$)</Label>
                    <Input id="orcamento" type="number" step="0.01" min="0" placeholder="0.00" className="rounded-none border-gray-300 focus-visible:ring-primary h-12" {...register("totalBudget")} />
                    {errors.totalBudget && <p className="text-red-500 text-xs">{errors.totalBudget.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="manager" className="text-xs font-bold text-gray-500 uppercase tracking-widest">Gerente de Projetos</Label>
                    <Input id="manager" placeholder="Nome do gerente" className="rounded-none border-gray-300 focus-visible:ring-primary h-12" {...register("manager")} />
                    {errors.manager && <p className="text-red-500 text-xs">{errors.manager.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="analistPed" className="text-xs font-bold text-gray-500 uppercase tracking-widest">Analista P&D (Opcional)</Label>
                    <Input id="analistPed" placeholder="Nome do analista" className="rounded-none border-gray-300 focus-visible:ring-primary h-12" {...register("analistPed")} />
                    {errors.analistPed && <p className="text-red-500 text-xs">{errors.analistPed.message}</p>}
                  </div>
                </div>

                <div className="mt-8 flex gap-3 pt-4 border-t border-gray-100">
                  <Button type="submit" disabled={createProjectMutation.isPending} className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 font-mono uppercase tracking-widest font-bold h-12">
                    {createProjectMutation.isPending ? "Processando..." : "Confirm Deploy"}
                  </Button>

                  <Button type="button" variant="outline" onClick={() => { setShowForm(false); reset(); }} className="rounded-none border-gray-300 text-gray-700 hover:bg-gray-50 h-12 px-8 font-mono uppercase tracking-widest">
                    Abort
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        )}

        {/* Projects Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-800">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Nome
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Gerente
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Progresso
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Ações
                  </th>
                </tr>
              </thead>

              <tbody>
              {isLoading && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500 font-bold animate-pulse">
                    LOADING PROJECTS FROM SERVER...
                  </td>
                </tr>
              )}
              {isError && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-red-500 font-bold">
                    FAILED TO LOAD PROJECTS
                  </td>
                </tr>
              )}
              {!isLoading && !isError && filteredProjects.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    Nenhum projeto encontrado para este gerente.
                  </td>
                </tr>
              )}
              {!isLoading && !isError && filteredProjects.map((project: any, i: number) => {
                const id = project.id || project.id_projeto || "N/A";
                const name = project.name || project.nome_projeto || "Untitled";
                const manager = project.gerente || project.manager || "N/A";
                const status = project.status || project.status_geral || "N/A";
                const statusColor = status === "Concluído" ? "text-gray-500 border-gray-300 bg-gray-50" :
                                    status === "Atrasado" ? "text-destructive border-destructive bg-destructive/5" :
                                    "text-primary border-primary bg-primary/10";
                const progress = project.progressPercent || project.progress || 0;

                return (
                  <tr
                    key={id + i}
                    onClick={() => setActiveProject(project)}
                    className="group border-b border-gray-100 hover:bg-primary/5 transition-colors cursor-pointer animate-in fade-in duration-500"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >

                    <td className="px-6 py-3 text-sm font-mono font-bold text-gray-900">
                      {id}
                    </td>

                    <td className="px-6 py-3 text-sm font-semibold text-gray-900">
                      {name}
                    </td>

                    <td className="px-6 py-3 text-sm text-gray-600">
                      {manager}
                    </td>

                    <td className="px-6 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-none text-xs font-medium border ${statusColor}`}>
                        {status}
                      </span>
                    </td>

                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-full bg-gray-100 overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500 min-w-8 text-right font-bold font-mono">
                          {progress}%
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3" onClick={(e) => e.stopPropagation()}>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10 group/btn">
                          <Edit className="h-4 w-4 text-gray-400 group-hover/btn:text-primary" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive/10 group/btn">
                          <Trash2 className="h-4 w-4 text-gray-400 group-hover/btn:text-destructive" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Project Control Center Sheet */}
        <Sheet open={!!activeProject} onOpenChange={(open) => !open && setActiveProject(null)}>
          <SheetContent side="right" className="w-[90vw] sm:max-w-[1400px] p-0 flex flex-col bg-gray-50 border-l border-gray-200">
            {activeProject && (
              <>
                <div className="bg-[#0A0A0A] text-white p-6 border-b border-[#2A2A2A]">
                  <SheetHeader>
                    <div className="flex items-center gap-3">
                      <LayoutDashboard className="w-6 h-6 text-[#16a34a]" />
                      <SheetTitle className="text-white text-xl font-bold tracking-tight">Project Control Center</SheetTitle>
                    </div>
                    <SheetDescription className="text-gray-400 font-mono mt-1">
                      {activeProject.id_projeto} // {activeProject.nome_projeto}
                    </SheetDescription>
                  </SheetHeader>
                  <div className="flex gap-4 mt-6 font-mono text-xs text-gray-400">
                    <div><span className="text-gray-600">LEAD:</span> {activeProject.gerente}</div>
                    <div><span className="text-gray-600">STATUS:</span> <span className="text-[#16a34a]">{activeProject.status_geral}</span></div>
                    <div><span className="text-gray-600">R&D:</span> {activeProject.analista_ped}</div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="bg-black border border-gray-200 p-1 mb-6 flex gap-1 rounded-none shadow-sm h-auto">
                      <TabsTrigger value="overview" className="data-[state=active]:bg-[#16a34a] data-[state=active]:text-white rounded-none py-2 px-4 shadow-none"><LayoutDashboard className="w-4 h-4 mr-2"/> Overview</TabsTrigger>
                      <TabsTrigger value="cronograma" className="data-[state=active]:bg-[#16a34a] data-[state=active]:text-white rounded-none py-2 px-4 shadow-none"><CalendarDays className="w-4 h-4 mr-2"/> Cronograma</TabsTrigger>
                      <TabsTrigger value="ped" className="data-[state=active]:bg-[#16a34a] data-[state=active]:text-white rounded-none py-2 px-4 shadow-none"><FlaskConical className="w-4 h-4 mr-2"/> P&D</TabsTrigger>
                      <TabsTrigger value="financeiro" className="data-[state=active]:bg-[#16a34a] data-[state=active]:text-white rounded-none py-2 px-4 shadow-none"><DollarSign className="w-4 h-4 mr-2"/> Financeiro</TabsTrigger>
                      <TabsTrigger value="equipe" className="data-[state=active]:bg-[#16a34a] data-[state=active]:text-white rounded-none py-2 px-4 shadow-none"><Users className="w-4 h-4 mr-2"/> Equipe</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview">
                      <Card className="p-6 border-0 shadow-md">
                        <h3 className="font-bold text-gray-900 mb-4">Informações Gerais</h3>
                        <div className="space-y-4">
                          <div>
                            <Label className="text-gray-500 text-xs font-mono uppercase">Descrição</Label>
                            <p className="text-sm mt-1">{activeProject.descricao}</p>
                          </div>
                          <div>
                            <Label className="text-gray-500 text-xs font-mono uppercase">Histórico de Evolução</Label>
                            <p className="text-sm mt-1">{activeProject.historico_evolucao}</p>
                          </div>
                          <Button className="mt-4 bg-[#16a34a] hover:bg-[#49B265] rounded-none"><Edit className="mr-2 w-4 h-4"/> Editar Detalhes</Button>
                        </div>
                      </Card>
                    </TabsContent>

                    <TabsContent value="cronograma" className="flex-1 overflow-auto m-0">
                      <div className="bg-white rounded-md border border-gray-200 overflow-hidden">
                        <Cronograma />
                      </div>
                    </TabsContent>

                    <TabsContent value="ped" className="flex-1 overflow-auto m-0">
                      <div className="bg-white rounded-md border border-gray-200 overflow-hidden">
                        <PeD />
                      </div>
                    </TabsContent>

                    <TabsContent value="financeiro" className="flex-1 overflow-auto m-0">
                      <div className="bg-white rounded-md border border-gray-200 overflow-hidden">
                        <Financeiro />
                      </div>
                    </TabsContent>

                    <TabsContent value="equipe" className="flex-1 overflow-auto m-0">
                      <div className="bg-white rounded-md border border-gray-200 overflow-hidden">
                        <Colaboradores />
                      </div>
                    </TabsContent>

                  </Tabs>
                </div>
              </>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}