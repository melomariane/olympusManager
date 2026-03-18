"use client";

import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Plus, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";

export function PeD() {
  const [showForm, setShowForm] = useState(false);

  const aportes = [
    {
      id_aporte: "APT-001",
      id_projeto: "PRJ-001",
      tipo_movimentacao: "Entrada",
      valor_programado: 150000,
      valor_realizado: 150000,
      data_movimentacao: "2026-01-15",
    },
    {
      id_aporte: "APT-002",
      id_projeto: "PRJ-001",
      tipo_movimentacao: "Saída",
      valor_programado: 45000,
      valor_realizado: 42000,
      data_movimentacao: "2026-02-10",
    },
    {
      id_aporte: "APT-003",
      id_projeto: "PRJ-002",
      tipo_movimentacao: "Entrada",
      valor_programado: 200000,
      valor_realizado: 200000,
      data_movimentacao: "2026-01-20",
    },
    {
      id_aporte: "APT-004",
      id_projeto: "PRJ-002",
      tipo_movimentacao: "Saída",
      valor_programado: 60000,
      valor_realizado: 58500,
      data_movimentacao: "2026-03-05",
    },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR");
  };

  // Calcular totais
  const totalEntradas = aportes
    .filter((a) => a.tipo_movimentacao === "Entrada")
    .reduce((sum, a) => sum + a.valor_realizado, 0);

  const totalSaidas = aportes
    .filter((a) => a.tipo_movimentacao === "Saída")
    .reduce((sum, a) => sum + a.valor_realizado, 0);

  return     <div className="p-0">
      <div className="mx-auto flex h-full flex-col">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                P&D - Aportes & Investimentos
              </h1>
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                // R&D_Capital_Flow_Registry
              </p>
            </div>
          </div>

          <Button
            className="bg-primary hover:bg-primary/90 text-white rounded-none font-mono text-xs uppercase tracking-widest h-9"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="mr-2 h-4 w-4" />
            New_Investment
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm group">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">TOTAL_INFLOW</p>
                <p className="text-2xl font-mono font-bold text-gray-900">
                  {formatCurrency(totalEntradas)}
                </p>
              </div>
              <div className="bg-primary/10 p-2.5 rounded-none border border-primary/20">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">TOTAL_OUTFLOW</p>
                <p className="text-2xl font-mono font-bold text-gray-900">
                  {formatCurrency(totalSaidas)}
                </p>
              </div>
              <div className="bg-destructive/10 p-2.5 rounded-none border border-destructive/20">
                <TrendingDown className="h-5 w-5 text-destructive" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">NET_LIQUIDITY</p>
                <p className="text-2xl font-mono font-bold text-accent">
                  {formatCurrency(totalEntradas - totalSaidas)}
                </p>
              </div>
              <div className="bg-accent/10 p-2.5 rounded-none border border-accent/20">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
            </div>
          </Card>
        </div>

        {/* Form        */}
        {showForm && (
          <Card className="mb-8 border-gray-200 bg-white rounded-none border-t-4 border-t-primary shadow-sm animate-in fade-in slide-in-from-top-4">
            <div className="p-6">
              <h3 className="mb-6 font-mono text-sm font-bold uppercase tracking-widest text-gray-900 border-b border-gray-100 pb-4">
                Deploy Investment Registry
              </h3>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="id_aporte" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Entry ID</Label>
                  <Input id="id_aporte" placeholder="APT-005" className="rounded-none border-gray-300 h-10 font-mono text-sm" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="id_projeto" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Project ID</Label>
                  <Input id="id_projeto" placeholder="PRJ-001" className="rounded-none border-gray-300 h-10 font-mono text-sm" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tipo" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Flow Type</Label>
                  <select
                    id="tipo"
                    className="w-full rounded-none border border-gray-300 px-3 h-10 text-sm focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option>Entrada</option>
                    <option>Saída</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="data_mov" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Operation Date</Label>
                  <Input id="data_mov" type="date" className="rounded-none border-gray-300 h-10" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="valor_prog" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Projected (R$)</Label>
                  <Input id="valor_prog" type="number" step="0.01" placeholder="0.00" className="rounded-none border-gray-300 h-10 font-mono" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="valor_real" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Realized (R$)</Label>
                  <Input id="valor_real" type="number" step="0.01" placeholder="0.00" className="rounded-none border-gray-300 h-10 font-mono" />
                </div>
              </div>

              <div className="mt-8 flex gap-3 pt-4 border-t border-gray-100">
                <Button className="bg-primary hover:bg-primary/90 rounded-none px-6 font-mono text-xs uppercase tracking-widest font-bold h-10 text-white">
                  Execute_Commit
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)} className="rounded-none border-gray-300 text-gray-700 h-10 px-6 font-mono text-xs uppercase tracking-widest">
                  Abort
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Aportes Table */}
        <Card className="rounded-none border-gray-200 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/50">
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">
                    Entry_Code
                  </th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">
                    Project_ID
                  </th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">
                    Flow_Vector
                  </th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">
                    Programmed
                  </th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">
                    Realized
                  </th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">
                    Timestamp
                  </th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">
                    Delta
                  </th>
                </tr>
              </thead>

              <tbody>
                {aportes.map((aporte) => {
                  const diferenca =
                    aporte.valor_realizado - aporte.valor_programado;

                  return (
                    <tr
                      key={aporte.id_aporte}
                      className="border-b border-gray-100 hover:bg-primary/5 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-mono font-bold text-gray-900 leading-none">
                        {aporte.id_aporte}
                      </td>

                      <td className="px-6 py-4 text-sm font-mono text-gray-500 leading-none">
                        {aporte.id_projeto}
                      </td>

                      <td className="px-6 py-4 leading-none">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-none text-xs font-medium border ${
                            aporte.tipo_movimentacao === "Entrada"
                              ? "text-primary border-primary bg-primary/10"
                              : "text-destructive border-destructive bg-destructive/10"
                          }`}
                        >
                          {aporte.tipo_movimentacao.toUpperCase()}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm font-mono text-gray-500 leading-none">
                        {formatCurrency(aporte.valor_programado)}
                      </td>

                      <td className="px-6 py-4 text-sm font-mono font-bold text-gray-900 leading-none">
                        {formatCurrency(aporte.valor_realizado)}
                      </td>

                      <td className="px-6 py-4 text-sm font-mono text-gray-500 leading-none">
                        {formatDate(aporte.data_movimentacao)}
                      </td>

                      <td
                        className={`px-6 py-4 text-sm font-mono font-bold leading-none ${
                          diferenca > 0
                            ? "text-primary"
                            : diferenca < 0
                            ? "text-destructive"
                            : "text-gray-400"
                        }`}
                      >
                        {diferenca > 0 ? "+" : ""}
                        {formatCurrency(diferenca)}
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
  ;
}