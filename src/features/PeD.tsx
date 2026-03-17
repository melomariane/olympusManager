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

  return (
    <div className="p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              P&amp;D - Aportes
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Tabela: f_PeD_Aportes - Entradas e Saídas de P&amp;D
            </p>
          </div>

          <Button
            className="bg-[#22c55e] hover:bg-[#16a34a]"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Novo Aporte
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="mb-1 text-2xl font-semibold text-gray-900">
                  {formatCurrency(totalEntradas)}
                </p>
                <p className="text-sm text-gray-600">Total de Entradas</p>
              </div>

              <div className="rounded-lg bg-green-100 p-3">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="mb-1 text-2xl font-semibold text-gray-900">
                  {formatCurrency(totalSaidas)}
                </p>
                <p className="text-sm text-gray-600">Total de Saídas</p>
              </div>

              <div className="rounded-lg bg-red-100 p-3">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="mb-1 text-2xl font-semibold text-gray-900">
                  {formatCurrency(totalEntradas - totalSaidas)}
                </p>
                <p className="text-sm text-gray-600">Saldo Líquido</p>
              </div>

              <div className="rounded-lg bg-blue-100 p-3">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-6 p-6">
            <h3 className="mb-4 text-lg font-semibold">
              Adicionar Novo Aporte
            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="id_aporte">ID do Aporte</Label>
                <Input id="id_aporte" placeholder="APT-005" />
              </div>

              <div>
                <Label htmlFor="id_projeto">ID do Projeto</Label>
                <Input id="id_projeto" placeholder="PRJ-001" />
              </div>

              <div>
                <Label htmlFor="tipo">Tipo de Movimentação</Label>
                <select
                  id="tipo"
                  className="w-full rounded-md border border-gray-300 px-3 py-2"
                >
                  <option>Entrada</option>
                  <option>Saída</option>
                </select>
              </div>

              <div>
                <Label htmlFor="data_mov">Data da Movimentação</Label>
                <Input id="data_mov" type="date" />
              </div>

              <div>
                <Label htmlFor="valor_prog">Valor Programado (R$)</Label>
                <Input
                  id="valor_prog"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>

              <div>
                <Label htmlFor="valor_real">Valor Realizado (R$)</Label>
                <Input
                  id="valor_real"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <Button className="bg-[#22c55e] hover:bg-[#16a34a]">
                Salvar
              </Button>

              <Button variant="outline" onClick={() => setShowForm(false)}>
                Cancelar
              </Button>
            </div>
          </Card>
        )}

        {/* Aportes Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    ID Aporte
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Projeto
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Tipo
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Valor Programado
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Valor Realizado
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Data
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Diferença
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
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">
                        {aporte.id_aporte}
                      </td>

                      <td className="px-4 py-3 text-sm text-gray-600">
                        {aporte.id_projeto}
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-1 text-xs ${
                            aporte.tipo_movimentacao === "Entrada"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {aporte.tipo_movimentacao}
                        </span>
                      </td>

                      <td className="px-4 py-3 text-sm text-gray-900">
                        {formatCurrency(aporte.valor_programado)}
                      </td>

                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                        {formatCurrency(aporte.valor_realizado)}
                      </td>

                      <td className="px-4 py-3 text-sm text-gray-600">
                        {formatDate(aporte.data_movimentacao)}
                      </td>

                      <td
                        className={`px-4 py-3 text-sm font-medium ${
                          diferenca > 0
                            ? "text-green-600"
                            : diferenca < 0
                            ? "text-red-600"
                            : "text-gray-600"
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
  );
}