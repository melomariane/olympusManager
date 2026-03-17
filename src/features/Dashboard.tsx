"use client";

import { Card } from "@/src/components/ui/card";
import {
  FolderKanban,
  TrendingUp,
  DollarSign,
  AlertTriangle,
} from "lucide-react";

export default function DashboardPage() {
  const stats = [
    {
      id: 1,
      title: "Total de Projetos",
      value: "8",
      icon: FolderKanban,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      id: 2,
      title: "Em Andamento",
      value: "5",
      icon: TrendingUp,
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      id: 3,
      title: "Valor Total (R$)",
      value: "850K",
      icon: DollarSign,
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      id: 4,
      title: "Projetos Atrasados",
      value: "1",
      icon: AlertTriangle,
      bgColor: "bg-red-100",
      iconColor: "text-red-600",
    },
  ];

  const projects = [
    {
      id: "PRJ-001",
      name: "Projeto GP",
      gerente: "Maria Silva",
      status: "Em andamento",
      statusColor: "bg-green-100 text-green-700",
      progress: 65,
    },
    {
      id: "PRJ-002",
      name: "Sistema ERP",
      gerente: "João Santos",
      status: "Em andamento",
      statusColor: "bg-green-100 text-green-700",
      progress: 40,
    },
    {
      id: "PRJ-003",
      name: "App Mobile",
      gerente: "Ana Costa",
      status: "Atrasado",
      statusColor: "bg-red-100 text-red-700",
      progress: 25,
    },
    {
      id: "PRJ-004",
      name: "Infraestrutura Cloud",
      gerente: "Pedro Lima",
      status: "Concluído",
      statusColor: "bg-blue-100 text-blue-700",
      progress: 100,
    },
  ];

  return (
    <div className="p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Dashboard de Projetos
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Gerencie e monitore seus projetos em tempo real.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card key={stat.id} className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="mb-1 text-3xl font-semibold text-gray-900">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                  </div>

                  <div className={`${stat.bgColor} rounded-lg p-3`}>
                    <Icon className={`h-6 w-6 ${stat.iconColor}`} />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Lista de Projetos
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Nome do Projeto
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Gerente
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                    Progresso
                  </th>
                </tr>
              </thead>

              <tbody>
                {projects.map((project) => (
                  <tr
                    key={project.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {project.id}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-900">
                      {project.name}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {project.gerente}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-xs ${project.statusColor}`}
                      >
                        {project.status}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-full rounded-full bg-gray-200">
                          <div
                            className="h-2 rounded-full bg-green-500 transition-all"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>

                        <span className="min-w-10 text-sm text-gray-600">
                          {project.progress}%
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