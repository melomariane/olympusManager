"use client";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Plus, Users } from "lucide-react";
import { useState } from "react";

export function Colaboradores() {
  const [showForm, setShowForm] = useState(false);

  const alocacoes = [
    {
      id_alocacao: "ALC-001",
      id_projeto: "PRJ-001",
      nome_colaborador: "Carlos Mendes",
      mes_referencia: "01/2026",
      horas_alocadas: 160,
      gasto_no_mes: 12000,
    },
    {
      id_alocacao: "ALC-002",
      id_projeto: "PRJ-001",
      nome_colaborador: "Fernanda Lima",
      mes_referencia: "01/2026",
      horas_alocadas: 120,
      gasto_no_mes: 9000,
    },
    {
      id_alocacao: "ALC-003",
      id_projeto: "PRJ-002",
      nome_colaborador: "Roberto Dias",
      mes_referencia: "01/2026",
      horas_alocadas: 140,
      gasto_no_mes: 10500,
    },
    {
      id_alocacao: "ALC-004",
      id_projeto: "PRJ-001",
      nome_colaborador: "Carlos Mendes",
      mes_referencia: "02/2026",
      horas_alocadas: 150,
      gasto_no_mes: 11250,
    },
    {
      id_alocacao: "ALC-005",
      id_projeto: "PRJ-002",
      nome_colaborador: "Ana Paula",
      mes_referencia: "02/2026",
      horas_alocadas: 130,
      gasto_no_mes: 9750,
    },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  // Calcular totais
  const totalHoras = alocacoes.reduce((sum, a) => sum + a.horas_alocadas, 0);
  const totalCusto = alocacoes.reduce((sum, a) => sum + a.gasto_no_mes, 0);

  return (
    <div className="p-0">
      <div className="mx-auto flex h-full flex-col">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                Recursos & Alocação de Staff
              </h1>
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                // Human_Capital_Utilization_metrics
              </p>
            </div>
          </div>

          <Button
            className="bg-primary hover:bg-primary/90 text-white rounded-none font-mono text-xs uppercase tracking-widest h-9"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Provision_Resource
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm">
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">TOTAL_UTILIZATION_HRS</p>
            <p className="text-2xl font-mono font-bold text-gray-900">
              {totalHoras.toLocaleString()} <span className="text-sm font-normal text-gray-400">h</span>
            </p>
          </Card>

          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm">
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">AGGREGATE_RESOURCE_COST</p>
            <p className="text-2xl font-mono font-bold text-primary">
              {formatCurrency(totalCusto)}
            </p>
          </Card>

          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm">
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">AVG_HOURLY_RATE</p>
            <p className="text-2xl font-mono font-bold text-accent">
              {formatCurrency(totalCusto / (totalHoras || 1))}
            </p>
          </Card>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-8 border-gray-200 bg-white rounded-none border-t-4 border-t-primary shadow-sm animate-in fade-in slide-in-from-top-4">
            <div className="p-6">
              <h3 className="mb-6 font-mono text-sm font-bold uppercase tracking-widest text-gray-900 border-b border-gray-100 pb-4">
                Provision Resource Slot
              </h3>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="id_aloc" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Allocation ID</Label>
                  <Input id="id_aloc" placeholder="ALC-005" className="rounded-none border-gray-300 h-10 font-mono text-sm" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="id_projeto" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Project ID</Label>
                  <Input id="id_projeto" placeholder="PRJ-001" className="rounded-none border-gray-300 h-10 font-mono text-sm" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nome" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Resource Name</Label>
                  <Input id="nome" placeholder="John Doe" className="rounded-none border-gray-300 h-10" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="funcao" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Function / Role</Label>
                  <Input id="funcao" placeholder="Backend Eng, UI Designer..." className="rounded-none border-gray-300 h-10" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="horas" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Allocated Time (Hrs)</Label>
                  <Input id="horas" type="number" placeholder="40" className="rounded-none border-gray-300 h-10 font-mono" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="valor" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Hourly Output (R$)</Label>
                  <Input id="valor" type="number" placeholder="85.00" className="rounded-none border-gray-300 h-10 font-mono" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="competencia" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Billing Period</Label>
                  <Input id="competencia" placeholder="YYYY-MM" className="rounded-none border-gray-300 h-10 font-mono" />
                </div>
              </div>

              <div className="mt-8 flex gap-3 pt-4 border-t border-gray-100">
                <Button className="bg-primary hover:bg-primary/90 rounded-none px-6 font-mono text-xs uppercase tracking-widest font-bold h-10 text-white">
                  Execute_Allocation
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)} className="rounded-none border-gray-300 text-gray-700 h-10 px-6 font-mono text-xs uppercase tracking-widest">
                  Abort
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Alocacoes Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">ID Alocação</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Projeto</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Colaborador</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Mês Ref.</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Horas</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Gasto</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">R$/Hora</th>
                </tr>
              </thead>
              <tbody>
                {alocacoes.map((alocacao) => {
                  const valorHora = alocacao.gasto_no_mes / alocacao.horas_alocadas;
                  return (
                    <tr key={alocacao.id_alocacao} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">
                        {alocacao.id_alocacao}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {alocacao.id_projeto}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {alocacao.nome_colaborador}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {alocacao.mes_referencia}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {alocacao.horas_alocadas}h
                      </td>
                      <td className="py-3 px-4 text-sm font-semibold text-gray-900">
                        {formatCurrency(alocacao.gasto_no_mes)}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {formatCurrency(valorHora)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
