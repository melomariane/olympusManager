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
  const totalGastos = alocacoes.reduce((sum, a) => sum + a.gasto_no_mes, 0);
  const mediaHoraria = totalGastos / totalHoras;

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Alocação de Colaboradores
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Tabela: f_Alocacao_Colaboradores - Despesas com Pessoal
            </p>
          </div>
          <Button 
            className="bg-[#22c55e] hover:bg-[#16a34a]"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Nova Alocação
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-2xl font-semibold text-gray-900 mb-1">
                  {alocacoes.length}
                </p>
                <p className="text-sm text-gray-600">Total de Alocações</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <p className="text-sm text-gray-600 mb-1">Total de Horas</p>
            <p className="text-2xl font-semibold text-gray-900">
              {totalHoras.toLocaleString("pt-BR")}h
            </p>
          </Card>

          <Card className="p-5">
            <p className="text-sm text-gray-600 mb-1">Total de Gastos</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(totalGastos)}
            </p>
          </Card>

          <Card className="p-5">
            <p className="text-sm text-gray-600 mb-1">Média por Hora</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(mediaHoraria)}
            </p>
          </Card>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Adicionar Nova Alocação</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="id_aloc">ID da Alocação</Label>
                <Input id="id_aloc" placeholder="ALC-006" />
              </div>
              <div>
                <Label htmlFor="id_proj">ID do Projeto</Label>
                <Input id="id_proj" placeholder="PRJ-001" />
              </div>
              <div>
                <Label htmlFor="colaborador">Nome do Colaborador</Label>
                <Input id="colaborador" placeholder="Nome completo" />
              </div>
              <div>
                <Label htmlFor="mes_ref">Mês de Referência</Label>
                <Input id="mes_ref" placeholder="03/2026" />
              </div>
              <div>
                <Label htmlFor="horas">Horas Alocadas</Label>
                <Input id="horas" type="number" placeholder="0" />
              </div>
              <div>
                <Label htmlFor="gasto">Gasto no Mês (R$)</Label>
                <Input id="gasto" type="number" step="0.01" placeholder="0.00" />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <Button className="bg-[#22c55e] hover:bg-[#16a34a]">Salvar</Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancelar</Button>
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
