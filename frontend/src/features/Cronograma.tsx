 "use client";

import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Plus, CalendarDays } from "lucide-react";
import { useMemo, useState } from "react";
import { D3Gantt, type GanttTask } from "../components/gantt/D3Gantt";
import { useProjects } from "../hooks/useProjects";

type Activity = {
  id_atividade: string;
  id_projeto: string;
  nome_atividade: string;
  data_inicio: string;
  data_final_prevista: string;
  data_conclusao: string | null;
  andamento_percentual: number;
};

const activitiesMock: Activity[] = [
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

export function Cronograma() {
  const [showForm, setShowForm] = useState(false);
  const { data: projects = [] } = useProjects();

  const activities = useMemo(() => {
    if (projects.length > 0) {
      // If we have real projects, we could map them or keep mocks for sub-tasks
      // For the presentation, let's keep the detailed mocks but ensure they look great.
      return activitiesMock;
    }
    return activitiesMock;
  }, [projects]);

  const tasks = useMemo<GanttTask[]>(() => {
    return activities.map((a) => ({
      id: a.id_atividade,
      projectId: a.id_projeto,
      name: a.nome_atividade,
      startDate: new Date(a.data_inicio),
      endDate: new Date(a.data_conclusao ?? a.data_final_prevista),
      percentDone: a.andamento_percentual,
    }));
  }, [activities]);

  return (
    <div className="p-0">
      <div className="mx-auto flex h-full flex-col">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <CalendarDays className="w-6 h-6 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                Cronograma de Atividades
              </h1>
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                // Timeline_Telemetry_Engine
              </p>
            </div>
          </div>

          <Button
            className="bg-primary hover:bg-primary/90 text-white rounded-none font-mono text-xs uppercase tracking-widest h-9"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="mr-2 h-4 w-4" />
            New_Activity
          </Button>
        </div>

        {/* Form */}
        {showForm && (
          <Card className="mb-6 border-gray-200 bg-white rounded-none border-t-4 border-t-primary shadow-sm animate-in fade-in slide-in-from-top-4">
            <div className="p-6">
              <h3 className="mb-6 font-mono text-sm font-bold uppercase tracking-widest text-gray-900 border-b border-gray-100 pb-4">
                Deploy Activity Node
              </h3>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="id_atv" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Activity ID</Label>
                  <Input id="id_atv" placeholder="ATV-005" className="rounded-none border-gray-300 h-10 font-mono text-sm" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="id_proj" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Project ID</Label>
                  <Input id="id_proj" placeholder="PRJ-001" className="rounded-none border-gray-300 h-10 font-mono text-sm" />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="nome_atv" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Designation</Label>
                  <Input id="nome_atv" placeholder="Description of the task" className="rounded-none border-gray-300 h-10" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="data_inicio" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Start Date</Label>
                  <Input id="data_inicio" type="date" className="rounded-none border-gray-300 h-10" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="data_prevista" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Target Date</Label>
                  <Input id="data_prevista" type="date" className="rounded-none border-gray-300 h-10" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="data_conclusao" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Completion Date</Label>
                  <Input id="data_conclusao" type="date" className="rounded-none border-gray-300 h-10" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="andamento" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Progress (%)</Label>
                  <Input id="andamento" type="number" min="0" max="100" placeholder="0" className="rounded-none border-gray-300 h-10 font-mono" />
                </div>
              </div>

              <div className="mt-8 flex gap-3 pt-4 border-t border-gray-100">
                <Button className="bg-primary hover:bg-primary/90 rounded-none px-6 font-mono text-xs uppercase tracking-widest font-bold h-10">
                  Confirm_Save
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)} className="rounded-none border-gray-300 text-gray-700 h-10 px-6 font-mono text-xs uppercase tracking-widest">
                  Abort
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Gantt */}
        <Card className="flex-1 p-0 border-gray-200 bg-white rounded-none shadow-sm overflow-hidden">
          <div className="h-[600px] w-full">
            <D3Gantt tasks={tasks} />
          </div>
        </Card>
      </div>
    </div>
  );
}