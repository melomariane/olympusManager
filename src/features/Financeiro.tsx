"use client";

import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Plus } from "lucide-react";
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
    <div className="p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Gestão Financeira
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Tabela: f_Financeiro - Custos e Fluxo de Caixa
            </p>
          </div>

          <Button
            className="bg-[#22c55e] hover:bg-[#16a34a]"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Nova Transação
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card className="p-5">
            <p className="mb-1 text-sm text-gray-600">Total Receitas</p>
            <p className="text-2xl font-semibold text-green-600">
              {formatCurrency(totalReceitas)}
            </p>
          </Card>

          <Card className="p-5">
            <p className="mb-1 text-sm text-gray-600">Total Despesas Mensais</p>
            <p className="text-2xl font-semibold text-red-600">
              {formatCurrency(totalDespesas)}
            </p>
          </Card>

          <Card className="p-5">
            <p className="mb-1 text-sm text-gray-600">
              Saldo Mensal Programado
            </p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(totalProgramado)}
            </p>
          </Card>

          <Card className="p-5">
            <p className="mb-1 text-sm text-gray-600">Saldo Realizado</p>
            <p className="text-2xl font-semibold text-blue-600">
              {formatCurrency(totalRealizado)}
            </p>
          </Card>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-6 p-6">
            <h3 className="mb-4 text-lg font-semibold">
              Adicionar Nova Transação
            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="id_trans">ID da Transação</Label>
                <Input id="id_trans" placeholder="TRX-005" />
              </div>

              <div>
                <Label htmlFor="id_proj">ID do Projeto</Label>
                <Input id="id_proj" placeholder="PRJ-001" />
              </div>

              <div>
                <Label htmlFor="rubrica">Rubrica</Label>
                <Input
                  id="rubrica"
                  placeholder="Equipamentos, Software, Viagens..."
                />
              </div>

              <div>
                <Label htmlFor="parcela">Parcela</Label>
                <Input id="parcela" placeholder="1/3" />
              </div>

              <div>
                <Label htmlFor="fluxo">Fluxo de Caixa</Label>
                <select
                  id="fluxo"
                  className="w-full rounded-md border border-gray-300 px-3 py-2"
                >
                  <option>+ Receita</option>
                  <option>- Despesa</option>
                </select>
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

              <div>
                <Label htmlFor="data_prog">Data Programada</Label>
                <Input id="data_prog" type="date" />
              </div>

              <div>
                <Label htmlFor="data_real">Data Realizada</Label>
                <Input id="data_real" type="date" />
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

        {/* Transactions Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Projeto
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Rubrica
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Parcela
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Fluxo
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Programado
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Realizado
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Data Prog.
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Data Real.
                  </th>
                </tr>
              </thead>

              <tbody>
                {transacoes.map((transacao) => (
                  <tr
                    key={transacao.id_transacao}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {transacao.id_transacao}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {transacao.id_projeto}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-900">
                      {transacao.rubrica}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {transacao.parcela}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-xs ${
                          transacao.fluxo_caixa === "+ Receita"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {transacao.fluxo_caixa}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-900">
                      {formatCurrency(transacao.valor_programado)}
                    </td>

                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                      {formatCurrency(transacao.valor_realizado)}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {formatDate(transacao.data_programada)}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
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
