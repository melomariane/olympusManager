"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Database, Plus, Save, Loader2, FileUp, Edit3 } from "lucide-react";
import { Upload } from "./Upload";
import { useEntradaData } from "../hooks/useEntradaData";

export function EntradaDados() {
  const [activeTab, setActiveTab] = useState("clientes");
  const { clients, projects, loading, submitData } = useEntradaData();

  // States para valores selecionados (Select do Radix não funciona direto com FormData)
  const [selectedClientId, setSelectedClientId] = useState("");
  const [selectedProjId, setSelectedProjId] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Planejamento");
  const [selectedSchStatus, setSelectedSchStatus] = useState("Pendente");
  const [selectedRubrica, setSelectedRubrica] = useState("");

  // Hierarchy State
  const [macroProcess, setMacroProcess] = useState("");
  const [macroStart, setMacroStart] = useState("");
  const [macroEnd, setMacroEnd] = useState("");
  
  const [process, setProcess] = useState("");
  const [processStart, setProcessStart] = useState("");
  const [processEnd, setProcessEnd] = useState("");
  
  // Subtasks State
  const [tempSubtasks, setTempSubtasks] = useState<{name: string, description: string}[]>([]);
  const [newSubtaskName, setNewSubtaskName] = useState("");
  const [newSubtaskDesc, setNewSubtaskDesc] = useState("");

  const hierarchyData: Record<string, Record<string, string[]>> = {
    "Gerenciamento de projeto": {
      "Iniciação de projeto": ["Kick off", "Termo de Abertura", "Identificação de Stakeholders"],
      "Planejamento": ["Plano de Projeto", "WBS/EAP", "Cronograma Detalhado", "Plano de Riscos"],
      "Execução": ["Reunião de Status", "Entrega de Milestone", "Gestão de Mudanças"],
      "Monitoramento": ["Relatório de Performance", "Controle de Qualidade"],
      "Encerramento": ["Lições Aprendidas", "Aceite Final", "Arquivamento"]
    },
    "Engenharia / P&D": {
      "Requisitos": ["Levantamento", "Documento de Visão", "User Stories"],
      "Design": ["Arquitetura", "Prototipagem", "Design de Interface"],
      "Desenvolvimento": ["Sprint", "Codificação", "Code Review"],
      "Testes": ["Unitários", "Integrados", "UAT / Homologação"]
    }
  };

  const rubricas = [
    "I – Programas de computador, máquinas, equipamentos",
    "II – Implantação, ampliação ou modernização de laboratório de P&D",
    "III – Recursos humanos diretos",
    "IV – Recursos humanos indiretos",
    "V – Livros e periódicos técnicos",
    "VI – Materiais de consumo",
    "VII – Viagens",
    "VIII – Treinamento",
    "IX – Serviços técnicos de terceiros",
    "X – Outros correlatos",
    "XI – Custos Incorridos e Constituição de Reserva da Executora",
    "XII – Custos Incorridos e Constituição de Reserva da Coordenadora",
    "XIII – ISS"
  ];

  const handleSubmit = (e: React.FormEvent, endpoint: string, data: any) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    submitData(endpoint, data, () => {
      form.reset();
      setSelectedClientId("");
      setSelectedProjId("");
      setSelectedRubrica("");
    });
  };

  return (
    <div className="p-8 max-w-[1200px] mx-auto animate-in fade-in duration-700">
      <div className="mx-auto flex h-full flex-col">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <Database className="w-6 h-6 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                Data Entry & System Initialization
              </h1>
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                // Manual_Input_Telemetry_Source
              </p>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-gray-100 p-1 h-auto flex flex-wrap gap-1 border border-gray-200 rounded-none mb-8">
            <TabsTrigger value="clientes" className="data-[state=active]:bg-primary data-[state=active]:text-white text-gray-500 hover:text-gray-900 transition-all py-2 px-6 rounded-none font-mono text-[10px] uppercase tracking-widest">Clients</TabsTrigger>
            <TabsTrigger value="projetos" className="data-[state=active]:bg-primary data-[state=active]:text-white text-gray-500 hover:text-gray-900 transition-all py-2 px-6 rounded-none font-mono text-[10px] uppercase tracking-widest">Projects</TabsTrigger>
            <TabsTrigger value="cronograma" className="data-[state=active]:bg-primary data-[state=active]:text-white text-gray-500 hover:text-gray-900 transition-all py-2 px-6 rounded-none font-mono text-[10px] uppercase tracking-widest">Timeline</TabsTrigger>
            <TabsTrigger value="financeiro" className="data-[state=active]:bg-primary data-[state=active]:text-white text-gray-500 hover:text-gray-900 transition-all py-2 px-6 rounded-none font-mono text-[10px] uppercase tracking-widest">Finance</TabsTrigger>
            <TabsTrigger value="investimentos" className="data-[state=active]:bg-primary data-[state=active]:text-white text-gray-500 hover:text-gray-900 transition-all py-2 px-6 rounded-none font-mono text-[10px] uppercase tracking-widest">P&D_Invest</TabsTrigger>
            <TabsTrigger value="alocacoes" className="data-[state=active]:bg-primary data-[state=active]:text-white text-gray-500 hover:text-gray-900 transition-all py-2 px-6 rounded-none font-mono text-[10px] uppercase tracking-widest">Resources</TabsTrigger>
          </TabsList>

        {/* Formulário de Clientes */}
        <TabsContent value="clientes">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Clientes Existentes</CardTitle>
              <CardDescription>Visualize os clientes já cadastrados no sistema.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label>Selecionar Cliente</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder={clients.length > 0 ? "Ver lista de clientes..." : "Nenhum cliente cadastrado"} />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cadastro de Novo Cliente</CardTitle>
              <CardDescription>Adicione um novo cliente à base de dados.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => {
                const formData = new FormData(e.currentTarget);
                handleSubmit(e, "clients", { name: formData.get("name") });
              }} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="client-name">Nome do Cliente</Label>
                  <Input id="client-name" name="name" placeholder="Ex: Empresa ABC" required />
                </div>
                <Button type="submit" disabled={loading} className="bg-[#16a34a] hover:bg-[#16a34a]/90">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <Save className="mr-2 h-4 w-4" /> Salvar Cliente
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Formulário de Projetos */}
        <TabsContent value="projetos">
          <Tabs defaultValue="manual" className="space-y-4">
           <TabsList className="bg-[#1f1f1f] p-1 h-auto inline-flex gap-1 border border-[#2a2a2a] rounded-lg">
  <TabsTrigger 
    value="manual" 
    className="data-[state=active]:bg-[#16a34a] data-[state=active]:text-white text-gray-300 hover:bg-[#1a1a1a] hover:text-white transition-all px-4 py-2"
  >
    <Edit3 className="w-4 h-4 mr-2" /> Inserção Manual
  </TabsTrigger>
  <TabsTrigger 
    value="upload" 
    className="data-[state=active]:bg-[#16a34a] data-[state=active]:text-white text-gray-300 hover:bg-[#1a1a1a] hover:text-white transition-all px-4 py-2"
  >
    <FileUp className="w-4 h-4 mr-2" /> Upload de Documentos
  </TabsTrigger>
</TabsList>

            <TabsContent value="manual">
              <Card className="border-gray-200 bg-white rounded-none border-t-4 border-t-primary shadow-sm">
                <CardHeader className="border-b border-gray-100 pb-4 mb-6">
                  <CardTitle className="font-mono text-sm font-bold uppercase tracking-widest text-gray-900">Project_Initialization_Node</CardTitle>
                  <CardDescription className="text-xs text-gray-500">Manual entry for project metadata and core parameters.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={(e) => {
                    const f = new FormData(e.currentTarget);
                    handleSubmit(e, "projects", {
                      code: f.get("code"),
                      name: f.get("name"),
                      description: f.get("description"),
                      clientId: selectedClientId,
                      status: selectedStatus,
                      startDate: f.get("startDate") ? new Date(f.get("startDate") as string).toISOString() : undefined,
                      endDate: f.get("endDate") ? new Date(f.get("endDate") as string).toISOString() : undefined,
                      totalBudget: f.get("totalBudget") ? parseFloat(f.get("totalBudget") as string) : 0,
                      manager: f.get("manager"),
                      analistPed: f.get("analistPed"),
                    });
                  }} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="proj-code" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Project Code</Label>
                        <Input id="proj-code" name="code" placeholder="Ex: PRJ-001" className="rounded-none border-gray-300 h-10 font-mono" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="proj-name" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Project Name</Label>
                        <Input id="proj-name" name="name" placeholder="Ex: Expansion_Tier_1" className="rounded-none border-gray-300 h-10 font-semibold" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="proj-client" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Client Identifier</Label>
                        <Select value={selectedClientId} onValueChange={setSelectedClientId} required>
                          <SelectTrigger className="rounded-none border-gray-300 h-10">
                            <SelectValue placeholder="Select target client..." />
                          </SelectTrigger>
                          <SelectContent>
                            {clients.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* NEW: Prominent Manager/Analyst inputs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-4 border border-gray-100">
                      <div className="space-y-2">
                        <Label htmlFor="proj-manager" className="text-[10px] font-bold text-primary uppercase tracking-widest underline decoration-2 underline-offset-4">Primary Project Manager</Label>
                        <Input id="proj-manager" name="manager" placeholder="Full name of authority" className="rounded-none border-gray-300 h-10 bg-white" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="proj-analyst" className="text-[10px] font-bold text-primary uppercase tracking-widest underline decoration-2 underline-offset-4">Authorized R&D Analyst</Label>
                        <Input id="proj-analyst" name="analistPed" placeholder="Analyst designation" className="rounded-none border-gray-300 h-10 bg-white" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="proj-desc" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">System Description</Label>
                      <Textarea id="proj-desc" name="description" placeholder="Technical scope details..." className="rounded-none border-gray-300 min-h-[100px]" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="proj-status" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Lifecycle Status</Label>
                        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                          <SelectTrigger className="rounded-none border-gray-300 h-10">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Planejamento">Planejamento</SelectItem>
                            <SelectItem value="Em andamento">Em andamento</SelectItem>
                            <SelectItem value="Concluído">Concluído</SelectItem>
                            <SelectItem value="Atrasado">Atrasado</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="proj-start" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Start Vector</Label>
                        <Input id="proj-start" name="startDate" type="date" className="rounded-none border-gray-300 h-10" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="proj-end" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Target Vector</Label>
                        <Input id="proj-end" name="endDate" type="date" className="rounded-none border-gray-300 h-10" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="proj-budget" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Capital Allocation (R$)</Label>
                        <Input id="proj-budget" name="totalBudget" type="number" step="0.01" placeholder="0.00" className="rounded-none border-gray-300 h-10 font-mono" />
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100">
                      <Button type="submit" disabled={loading} className="bg-primary hover:bg-primary/90 text-white rounded-none font-mono text-xs uppercase tracking-widest h-12 px-8">
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        <Save className="mr-2 h-4 w-4" /> Finalize_Commit
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="upload">
              <Card className="overflow-hidden border-none shadow-none">
                <Upload />
              </Card>
            </TabsContent>
          </Tabs>
        </TabsContent>

        {/* Financeiro */}
        <TabsContent value="financeiro">
          <Card>
            <CardHeader>
              <CardTitle>Lançamento Financeiro</CardTitle>
              <CardDescription>Registre entradas ou saídas de um projeto.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => {
                const f = new FormData(e.currentTarget);
                handleSubmit(e, "finances", {
                  projectId: selectedProjId,
                  rubrica: selectedRubrica,
                  description: f.get("description"),
                  plannedAmount: parseFloat(f.get("plannedAmount") as string) || 0,
                  actualAmount: parseFloat(f.get("actualAmount") as string) || 0,
                  date: new Date(f.get("date") as string).toISOString(),
                  received: f.get("received") === "on",
                });
              }} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fin-proj">Projeto</Label>
                    <Select value={selectedProjId} onValueChange={setSelectedProjId} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um projeto" />
                      </SelectTrigger>
                      <SelectContent>
                        {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fin-rub">Rubrica (Standard)</Label>
                    <Select value={selectedRubrica} onValueChange={setSelectedRubrica} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a Rubrica..." />
                      </SelectTrigger>
                      <SelectContent>
                        {rubricas.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fin-desc">Descrição</Label>
                  <Input id="fin-desc" name="description" placeholder="Ex: Pagamento 1ª Parcela" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fin-planned">Valor Planejado (R$)</Label>
                    <Input id="fin-planned" name="plannedAmount" type="number" step="0.01" placeholder="0.00" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fin-actual">Valor Real (R$)</Label>
                    <Input id="fin-actual" name="actualAmount" type="number" step="0.01" placeholder="0.00" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fin-date">Data</Label>
                    <Input id="fin-date" name="date" type="date" required />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" name="received" className="w-4 h-4 accent-[#16a34a]" />
                      <span className="text-sm">Recebido/Pago?</span>
                    </label>
                  </div>
                </div>
                <Button type="submit" disabled={loading} className="bg-[#16a34a] hover:bg-[#16a34a]/90">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <Save className="mr-2 h-4 w-4" /> Salvar Lançamento
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Investimentos */}
        <TabsContent value="investimentos">
          <Card>
            <CardHeader>
              <CardTitle>Lançamento de Investimento (P&D)</CardTitle>
              <CardDescription>Registre aportes e investimentos em projetos de P&D.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => {
                const f = new FormData(e.currentTarget);
                handleSubmit(e, "investments", {
                  projectId: selectedProjId,
                  description: f.get("description"),
                  amount: parseFloat(f.get("amount") as string),
                  date: f.get("date") ? new Date(f.get("date") as string).toISOString() : undefined,
                });
              }} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="inv-proj">Projeto</Label>
                    <Select value={selectedProjId} onValueChange={setSelectedProjId} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um projeto" />
                      </SelectTrigger>
                      <SelectContent>
                        {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inv-date">Data</Label>
                    <Input id="inv-date" name="date" type="date" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inv-desc">Descrição do Investimento</Label>
                  <Input id="inv-desc" name="description" placeholder="Ex: Aporte Mensal Março" required />
                </div>
                <div className="space-y-2 w-full md:w-1/3">
                  <Label htmlFor="inv-amount">Valor do Aporte (R$)</Label>
                  <Input id="inv-amount" name="amount" type="number" step="0.01" placeholder="0.00" required />
                </div>
                <Button type="submit" disabled={loading} className="bg-[#16a34a] hover:bg-[#16a34a]/90">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <Save className="mr-2 h-4 w-4" /> Salvar Investimento
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alocações */}
        <TabsContent value="alocacoes">
          <Card>
            <CardHeader>
              <CardTitle>Alocação de Colaborador</CardTitle>
              <CardDescription>Vincule colaboradores e seus papéis aos projetos.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => {
                const f = new FormData(e.currentTarget);
                handleSubmit(e, "allocations", {
                  projectId: selectedProjId,
                  role: f.get("role"),
                  hours: parseInt(f.get("hours") as string),
                  startDate: new Date(f.get("startDate") as string).toISOString(),
                  endDate: new Date(f.get("endDate") as string).toISOString(),
                });
              }} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="alloc-proj">Projeto</Label>
                    <Select value={selectedProjId} onValueChange={setSelectedProjId} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um projeto" />
                      </SelectTrigger>
                      <SelectContent>
                        {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="alloc-role">Papel/Cargo</Label>
                    <Input id="alloc-role" name="role" placeholder="Ex: Gerente, Desenvolvedor" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="alloc-hours">Horas Estimadas</Label>
                    <Input id="alloc-hours" name="hours" type="number" placeholder="40" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="alloc-start">Data Início</Label>
                    <Input id="alloc-start" name="startDate" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="alloc-end">Data Fim</Label>
                    <Input id="alloc-end" name="endDate" type="date" required />
                  </div>
                </div>
                <Button type="submit" disabled={loading} className="bg-[#16a34a] hover:bg-[#16a34a]/90">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <Save className="mr-2 h-4 w-4" /> Salvar Alocação
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cronograma */}
        <TabsContent value="cronograma">
          <Card>
            <CardHeader>
              <CardTitle>Novo Item de Cronograma (Milestone)</CardTitle>
              <CardDescription>Adicione marcos e atividades ao cronograma do projeto.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => {
                const f = new FormData(e.currentTarget);
                handleSubmit(e, "schedules", {
                  projectId: selectedProjId,
                  macro: macroProcess ? {
                    name: macroProcess,
                    startDate: macroStart ? new Date(macroStart).toISOString() : undefined,
                    targetDate: macroEnd ? new Date(macroEnd).toISOString() : undefined,
                  } : undefined,
                  process: process ? {
                    name: process,
                    startDate: processStart ? new Date(processStart).toISOString() : undefined,
                    targetDate: processEnd ? new Date(processEnd).toISOString() : undefined,
                  } : undefined,
                  milestone: f.get("milestone"),
                  category: process ? `${macroProcess} > ${process}` : (macroProcess || "Geral"),
                  startDate: new Date(f.get("startDate") as string).toISOString(),
                  targetDate: new Date(f.get("targetDate") as string).toISOString(),
                  status: selectedSchStatus,
                  progressPercent: parseFloat(f.get("progressPercent") as string) || 0,
                  subtasks: tempSubtasks,
                });
                setTempSubtasks([]);
              }} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sch-proj">Projeto Alvo</Label>
                  <Select value={selectedProjId} onValueChange={setSelectedProjId} required>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Selecione um projeto para entrar com os dados..." />
                    </SelectTrigger>
                    <SelectContent>
                      {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-blue-50/30 p-4 border border-blue-100 rounded-lg">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-blue-700 uppercase tracking-tight flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500" /> 1. Macro Processo
                    </Label>
                    <div className="flex flex-col gap-2">
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Nome do Macro..." 
                          value={macroProcess} 
                          onChange={(e) => setMacroProcess(e.target.value)}
                          className="bg-white border-blue-200 h-9 text-sm flex-1"
                          required
                        />
                        <Select onValueChange={(v) => { setMacroProcess(v); setProcess(""); }}>
                          <SelectTrigger className="w-[140px] bg-blue-50 border-blue-200 h-9 text-[10px] uppercase">
                            <SelectValue placeholder="Sugestões" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.keys(hierarchyData).map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-[10px] text-blue-600 uppercase">Início Macro</Label>
                      <Input type="date" value={macroStart} onChange={(e) => setMacroStart(e.target.value)} className="bg-white border-blue-200 h-9" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] text-blue-600 uppercase">Fim Macro</Label>
                      <Input type="date" value={macroEnd} onChange={(e) => setMacroEnd(e.target.value)} className="bg-white border-blue-200 h-9" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/50 p-4 border border-slate-200 rounded-lg ml-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-slate-700 uppercase tracking-tight flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-slate-400" /> 1.1 Processo
                    </Label>
                    <div className="flex flex-col gap-2">
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Nome do Processo..." 
                          value={process} 
                          onChange={(e) => setProcess(e.target.value)}
                          className="bg-white h-9 text-sm flex-1"
                          disabled={!macroProcess}
                          required
                        />
                        <Select onValueChange={setProcess} disabled={!macroProcess}>
                          <SelectTrigger className="w-[140px] bg-slate-100 border-slate-200 h-9 text-[10px] uppercase">
                            <SelectValue placeholder="Sugestões" />
                          </SelectTrigger>
                          <SelectContent>
                            {macroProcess && hierarchyData[macroProcess] && Object.keys(hierarchyData[macroProcess]).map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-[10px] text-slate-500 uppercase">Início Processo</Label>
                      <Input type="date" value={processStart} onChange={(e) => setProcessStart(e.target.value)} className="bg-white h-9" disabled={!macroProcess} />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] text-slate-500 uppercase">Fim Processo</Label>
                      <Input type="date" value={processEnd} onChange={(e) => setProcessEnd(e.target.value)} className="bg-white h-9" disabled={!macroProcess} />
                    </div>
                  </div>
                </div>

                <div className="bg-green-50/20 p-4 border border-green-100 rounded-lg ml-8 space-y-4">
                  <Label className="text-xs font-bold text-green-700 uppercase tracking-tight flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" /> 1.1.1 Tarefa / Milestone
                  </Label>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sch-milestone" className="text-[10px] text-green-600 uppercase">Nome da Tarefa Final</Label>
                      <div className="flex gap-2">
                        <Select onValueChange={(v) => {
                          const input = document.getElementById("sch-milestone") as HTMLInputElement;
                          if (input) input.value = v;
                        }} disabled={!process}>
                          <SelectTrigger className="w-[180px] bg-white">
                            <SelectValue placeholder="Sugestões..." />
                          </SelectTrigger>
                          <SelectContent>
                            {macroProcess && process && hierarchyData[macroProcess] && hierarchyData[macroProcess][process] && hierarchyData[macroProcess][process].map(mi => <SelectItem key={mi} value={mi}>{mi}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <Input id="sch-milestone" name="milestone" placeholder="Ex: Kick-off" required className="flex-1 bg-white" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label htmlFor="sch-start" className="text-[10px] text-green-600 uppercase">Início Tarefa</Label>
                        <Input id="sch-start" name="startDate" type="date" required className="bg-white h-9" />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="sch-target" className="text-[10px] text-green-600 uppercase">Término Tarefa</Label>
                        <Input id="sch-target" name="targetDate" type="date" required className="bg-white h-9" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sch-cat">Categoria (Automático)</Label>
                    <Input id="sch-cat" name="category" value={process ? `${macroProcess} > ${process}` : macroProcess || ""} readOnly className="bg-gray-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sch-start">Data Início</Label>
                    <Input id="sch-start" name="startDate" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sch-target">Data Prevista Fim</Label>
                    <Input id="sch-target" name="targetDate" type="date" required />
                  </div>
                </div>

                {/* Seção de Atividades (Subtasks) */}
                <div className="border border-dashed border-gray-300 p-4 bg-gray-50/50">
                  <Label className="text-xs font-bold text-gray-500 uppercase mb-4 block">Atividades Detalhadas (Subtasks)</Label>
                  
                  <div className="flex flex-col md:flex-row gap-3 mb-4">
                    <div className="flex-1 space-y-1">
                      <Input 
                        placeholder="Nome da atividade..." 
                        value={newSubtaskName} 
                        onChange={(e) => setNewSubtaskName(e.target.value)} 
                        className="h-9 text-sm"
                      />
                    </div>
                    <div className="flex-[2] space-y-1">
                      <Input 
                        placeholder="Descrição da atividade..." 
                        value={newSubtaskDesc} 
                        onChange={(e) => setNewSubtaskDesc(e.target.value)} 
                        className="h-9 text-sm"
                      />
                    </div>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        if (newSubtaskName) {
                          setTempSubtasks([...tempSubtasks, { name: newSubtaskName, description: newSubtaskDesc }]);
                          setNewSubtaskName("");
                          setNewSubtaskDesc("");
                        }
                      }}
                    >
                      <Plus className="w-4 h-4 mr-1" /> Add
                    </Button>
                  </div>

                  {tempSubtasks.length > 0 && (
                    <div className="space-y-2 mt-2">
                      {tempSubtasks.map((st, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-white p-2 border border-gray-100 text-xs">
                          <div className="flex flex-col">
                            <span className="font-bold">{st.name}</span>
                            <span className="text-gray-500">{st.description}</span>
                          </div>
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="sm" 
                            className="text-red-500 h-6 px-2"
                            onClick={() => setTempSubtasks(tempSubtasks.filter((_, i) => i !== idx))}
                          >
                            Remover
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sch-status">Status da Tarefa</Label>
                    <Select value={selectedSchStatus} onValueChange={setSelectedSchStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pendente">Pendente</SelectItem>
                        <SelectItem value="Em andamento">Em andamento</SelectItem>
                        <SelectItem value="Concluído">Concluído</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sch-progress">Progresso (%)</Label>
                    <Input id="sch-progress" name="progressPercent" type="number" min="0" max="100" placeholder="0" />
                  </div>
                </div>
                <Button type="submit" disabled={loading} className="bg-[#16a34a] hover:bg-[#16a34a]/90 w-full md:w-auto h-12">
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <Save className="mr-2 h-4 w-4" /> Salvar Item de Cronograma Completo
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
