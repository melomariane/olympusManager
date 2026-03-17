"use client";

import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Plus } from "lucide-react";
import { useState } from "react";

export function Cronograma() {
  const [showForm, setShowForm] = useState(false);

  const activities = [
    {
      id_atividade: "ATV-001",
      id_projeto: "PRJ-001",
      nome_atividade: "Levantamento de Requisitos",
      data_inicio: "2026-01-05",
      data_final_prevista: "2026-01-20",
      data_conclusao: "2026-01-18",
      andamento_percentual: 100,
    },
    {
      id_atividade: "ATV-002",
      id_projeto: "PRJ-001",
      nome_atividade: "Desenvolvimento Backend",
      data_inicio: "2026-01-21",
      data_final_prevista: "2026-03-15",
      data_conclusao: null,
      andamento_percentual: 65,
    },
    {
      id_atividade: "ATV-003",
      id_projeto: "PRJ-001",
      nome_atividade: "Desenvolvimento Frontend",
      data_inicio: "2026-02-01",
      data_final_prevista: "2026-03-20",
      data_conclusao: null,
      andamento_percentual: 45,
    },
    {
      id_atividade: "ATV-004",
      id_projeto: "PRJ-002",
      nome_atividade: "Configuração de Ambiente",
      data_inicio: "2026-01-10",
      data_final_prevista: "2026-01-25",
      data_conclusao: "2026-01-24",
      andamento_percentual: 100,
    },
  ];

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-";

    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR");
  };

  return (
    <div className="p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Cronograma de Atividades
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Tabela: f_Cronograma - Cronograma e Atividades (Gráfico de Gantt)
            </p>
          </div>

          <Button
            className="bg-[#22c55e] hover:bg-[#16a34a]"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Nova Atividade
          </Button>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-6 p-6">
            <h3 className="mb-4 text-lg font-semibold">
              Adicionar Nova Atividade
            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="id_atv">ID da Atividade</Label>
                <Input id="id_atv" placeholder="ATV-005" />
              </div>

              <div>
                <Label htmlFor="id_proj">ID do Projeto</Label>
                <Input id="id_proj" placeholder="PRJ-001" />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="nome_atv">Nome da Atividade</Label>
                <Input id="nome_atv" placeholder="Descrição da tarefa" />
              </div>

              <div>
                <Label htmlFor="data_inicio">Data de Início</Label>
                <Input id="data_inicio" type="date" />
              </div>

              <div>
                <Label htmlFor="data_prevista">Data Final Prevista</Label>
                <Input id="data_prevista" type="date" />
              </div>

              <div>
                <Label htmlFor="data_conclusao">Data de Conclusão</Label>
                <Input id="data_conclusao" type="date" />
              </div>

              <div>
                <Label htmlFor="andamento">Andamento (%)</Label>
                <Input
                  id="andamento"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="0"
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

        {/* Activities Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    ID Atividade
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Projeto
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Nome
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Início
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Previsto
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Conclusão
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Progresso
                  </th>
                </tr>
              </thead>

              <tbody>
                {activities.map((activity) => (
                  <tr
                    key={activity.id_atividade}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {activity.id_atividade}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {activity.id_projeto}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-900">
                      {activity.nome_atividade}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {formatDate(activity.data_inicio)}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {formatDate(activity.data_final_prevista)}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {formatDate(activity.data_conclusao)}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 rounded-full bg-gray-200">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              activity.andamento_percentual === 100
                                ? "bg-green-500"
                                : activity.andamento_percentual >= 50
                                ? "bg-blue-500"
                                : "bg-orange-500"
                            }`}
                            style={{
                              width: `${activity.andamento_percentual}%`,
                            }}
                          />
                        </div>

                        <span className="min-w-10 text-sm text-gray-600">
                          {activity.andamento_percentual}%
                        </span>
                      </div>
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