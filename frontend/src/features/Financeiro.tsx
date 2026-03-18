"use client";

import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Plus, DollarSign } from "lucide-react";
import { useState } from "react";

export function Financeiro() {
  const [showForm, setShowForm] = useState(false);

  const transacoes = [
    {
      id_transacao: "TRX-001",
      id_projeto: "PRJ-001",
      rubrica: "Equipamentos",
      parcela: "1/3",
      fluxo_caixa: "- Despesa",
      valor_programado: 30000,
      valor_realizado: 28500,
      data_programada: "2026-01-15",
      data_realizada: "2026-01-14",
    },
    {
      id_transacao: "TRX-002",
      id_projeto: "PRJ-001",
      rubrica: "Licenças de Software",
      parcela: "1/1",
      fluxo_caixa: "- Despesa",
      valor_programado: 15000,
      valor_realizado: 15000,
      data_programada: "2026-02-01",
      data_realizada: "2026-02-01",
    },
    {
      id_transacao: "TRX-003",
      id_projeto: "PRJ-002",
      rubrica: "Viagens",
      parcela: "1/2",
      fluxo_caixa: "- Despesa",
      valor_programado: 8000,
      valor_realizado: 7200,
      data_programada: "2026-02-10",
      data_realizada: "2026-02-12",
    },
    {
      id_transacao: "TRX-004",
      id_projeto: "PRJ-001",
      rubrica: "Receita Projeto",
      parcela: "1/1",
      fluxo_caixa: "+ Receita",
      valor_programado: 150000,
      valor_realizado: 150000,
      data_programada: "2026-01-10",
      data_realizada: "2026-01-10",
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
  const totalReceitas = transacoes
    .filter((t) => t.fluxo_caixa === "+ Receita")
    .reduce((sum, t) => sum + t.valor_realizado, 0);

  const totalDespesas = transacoes
    .filter((t) => t.fluxo_caixa === "- Despesa")
    .reduce((sum, t) => sum + t.valor_realizado, 0);

  const totalProgramado = transacoes.reduce(
    (sum, t) =>
      t.fluxo_caixa === "+ Receita"
        ? sum + t.valor_programado
        : sum - t.valor_programado,
    0,
  );

  const totalRealizado = transacoes.reduce(
    (sum, t) =>
      t.fluxo_caixa === "+ Receita"
        ? sum + t.valor_realizado
        : sum - t.valor_realizado,
    0,
  );

  return (
    <div className="p-0">
      <div className="mx-auto flex h-full flex-col">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <DollarSign className="w-6 h-6 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                Gestão Financeira & Fluxo
              </h1>
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                // Capital_Allocation_&_Burn_Rate
              </p>
            </div>
          </div>

          <Button
            className="bg-primary hover:bg-primary/90 text-white rounded-none font-mono text-xs uppercase tracking-widest h-9"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="mr-2 h-4 w-4" />
            New_Transaction
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-4">
          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm">
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">TOTAL_REVENUE</p>
            <p className="text-2xl font-mono font-bold text-primary">
              {formatCurrency(totalReceitas)}
            </p>
          </Card>

          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm">
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">MONTHLY_EXPENSES</p>
            <p className="text-2xl font-mono font-bold text-destructive">
              {formatCurrency(totalDespesas)}
            </p>
          </Card>

          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm">
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">PROJECTED_BALANCE</p>
            <p className="text-2xl font-mono font-bold text-gray-900">
              {formatCurrency(totalProgramado)}
            </p>
          </Card>

          <Card className="p-6 border-gray-200 bg-white rounded-none shadow-sm">
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">REALIZED_BALANCE</p>
            <p className="text-2xl font-mono font-bold text-accent">
              {formatCurrency(totalRealizado)}
            </p>
          </Card>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-8 border-gray-200 bg-white rounded-none border-t-4 border-t-primary shadow-sm animate-in fade-in slide-in-from-top-4">
            <div className="p-6">
              <h3 className="mb-6 font-mono text-sm font-bold uppercase tracking-widest text-gray-900 border-b border-gray-100 pb-4">
                Deploy Financial Registry
              </h3>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="id_trans" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Transaction ID</Label>
                  <Input id="id_trans" placeholder="TRX-005" className="rounded-none border-gray-300 h-10 font-mono text-sm" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="id_proj" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Project ID</Label>
                  <Input id="id_proj" placeholder="PRJ-001" className="rounded-none border-gray-300 h-10 font-mono text-sm" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rubrica" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Rubric</Label>
                  <Input id="rubrica" placeholder="Equipment, Software, Trips..." className="rounded-none border-gray-300 h-10" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="parcela" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Installment</Label>
                  <Input id="parcela" placeholder="1/3" className="rounded-none border-gray-300 h-10 font-mono" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fluxo" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Cash Flow</Label>
                  <select
                    id="fluxo"
                    className="w-full rounded-none border border-gray-300 px-3 h-10 text-sm outline-none"
                  >
                    <option>+ Receita</option>
                    <option>- Despesa</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="valor_prog" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Projected (R$)</Label>
                  <Input id="valor_prog" type="number" step="0.01" placeholder="0.00" className="rounded-none border-gray-300 h-10 font-mono" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="valor_real" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Realized (R$)</Label>
                  <Input id="valor_real" type="number" step="0.01" placeholder="0.00" className="rounded-none border-gray-300 h-10 font-mono" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="data_prog" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Target Date</Label>
                  <Input id="data_prog" type="date" className="rounded-none border-gray-300 h-10" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="data_real" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Execution Date</Label>
                  <Input id="data_real" type="date" className="rounded-none border-gray-300 h-10" />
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

        {/* Transactions Table */}
        <Card className="rounded-none border-gray-200 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/50">
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">ID</th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">Project</th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">Category</th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">Part</th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">Flow</th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">Projected</th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">Realized</th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">Target</th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 font-bold leading-none">Actual</th>
                </tr>
              </thead>

              <tbody>
                {transacoes.map((transacao) => (
                  <tr
                    key={transacao.id_transacao}
                    className="border-b border-gray-100 hover:bg-primary/5 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-mono font-bold text-gray-900 leading-none">
                      {transacao.id_transacao}
                    </td>

                    <td className="px-6 py-4 text-sm font-mono text-gray-500 leading-none">
                      {transacao.id_projeto}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-900 leading-none">
                      {transacao.rubrica}
                    </td>

                    <td className="px-6 py-4 text-sm font-mono text-gray-500 leading-none">
                      {transacao.parcela}
                    </td>

                    <td className="px-6 py-4 leading-none">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-none text-xs font-medium border ${
                          transacao.fluxo_caixa === "+ Receita"
                            ? "text-primary border-primary bg-primary/10"
                            : "text-destructive border-destructive bg-destructive/10"
                        }`}
                      >
                        {transacao.fluxo_caixa.toUpperCase()}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm font-mono text-gray-500 leading-none">
                      {formatCurrency(transacao.valor_programado)}
                    </td>

                    <td className="px-6 py-4 text-sm font-mono font-bold text-gray-900 leading-none">
                      {formatCurrency(transacao.valor_realizado)}
                    </td>

                    <td className="px-6 py-4 text-sm font-mono text-gray-500 leading-none">
                      {formatDate(transacao.data_programada)}
                    </td>

                    <td className="px-6 py-4 text-sm font-mono text-gray-500 leading-none">
                      {formatDate(transacao.data_realizada)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
