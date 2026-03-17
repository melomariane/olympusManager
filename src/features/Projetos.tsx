"use client";

import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useState } from "react";

export function Projetos() {
  const [showForm, setShowForm] = useState(false);

  const projects = [
    {
      id_projeto: "PRJ-001",
      nome_projeto: "Projeto GP",
      gerente: "Maria Silva",
      analista_ped: "Carlos Mendes",
      descricao: "Desenvolvimento de sistema de gestão de processos",
      status_geral: "Em andamento",
      historico_evolucao:
        "Iniciado em 01/01/2026. Fase de desenvolvimento em progresso.",
    },
    {
      id_projeto: "PRJ-002",
      nome_projeto: "Sistema ERP",
      gerente: "João Santos",
      analista_ped: "Fernanda Lima",
      descricao: "Implementação de ERP corporativo",
      status_geral: "Em andamento",
      historico_evolucao: "Kick-off realizado. Requisitos levantados.",
    },
    {
      id_projeto: "PRJ-003",
      nome_projeto: "App Mobile",
      gerente: "Ana Costa",
      analista_ped: "Roberto Dias",
      descricao: "Desenvolvimento de aplicativo mobile para vendas",
      status_geral: "Atrasado",
      historico_evolucao: "Atraso devido a mudanças de escopo.",
    },
  ];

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
              Tabela: d_Projetos - Informações Gerais
            </p>
          </div>

          <Button
            className="bg-[#16a34a] hover:bg-[#49B265]"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Novo Projeto
          </Button>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-6 p-6">
            <h3 className="mb-4 text-lg font-semibold">Adicionar Novo Projeto</h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="id">ID do Projeto</Label>
                <Input id="id" placeholder="PRJ-004" />
              </div>

              <div>
                <Label htmlFor="nome">Nome do Projeto</Label>
                <Input id="nome" placeholder="Nome do projeto" />
              </div>

              <div>
                <Label htmlFor="gerente">Gerente Responsável</Label>
                <Input id="gerente" placeholder="Nome do gerente" />
              </div>

              <div>
                <Label htmlFor="analista">Analista de P&amp;D</Label>
                <Input id="analista" placeholder="Nome do analista" />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="descricao">Descrição</Label>
                <Textarea
                  id="descricao"
                  placeholder="Breve resumo do objetivo do projeto"
                />
              </div>

              <div>
                <Label htmlFor="status">Status Geral</Label>
                <select
                  id="status"
                  className="w-full rounded-md border border-gray-300 px-3 py-2"
                >
                  <option>Em andamento</option>
                  <option>Concluído</option>
                  <option>Atrasado</option>
                  <option>Pausado</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="historico">Histórico de Evolução</Label>
                <Textarea
                  id="historico"
                  placeholder="Anotações da evolução do projeto"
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

        {/* Projects Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Nome
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Gerente
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Analista P&amp;D
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Descrição
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Ações
                  </th>
                </tr>
              </thead>

              <tbody>
                {projects.map((project) => (
                  <tr
                    key={project.id_projeto}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {project.id_projeto}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-900">
                      {project.nome_projeto}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {project.gerente}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {project.analista_ped}
                    </td>

                    <td className="max-w-xs truncate px-4 py-3 text-sm text-gray-600">
                      {project.descricao}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-xs ${
                          project.status_geral === "Em andamento"
                            ? "bg-green-100 text-green-700"
                            : project.status_geral === "Atrasado"
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {project.status_geral}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4 text-blue-600" />
                        </Button>

                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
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