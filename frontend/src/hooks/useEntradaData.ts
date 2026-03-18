import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { toast } from 'sonner';

export function useEntradaData() {
  const [clients, setClients] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchInitialData = async () => {
    try {
      const [clientsData, projectsData] = await Promise.all([
        api.get('clients'),
        api.get('projects')
      ]);
      setClients(clientsData);
      setProjects(projectsData);
    } catch (error: any) {
      console.error("Erro ao carregar dados:", error);
      toast.error(`Erro ao carregar dados iniciais: ${error.message}`);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const submitData = async (endpoint: string, data: any, onSuccess?: () => void) => {
    setLoading(true);
    try {
      await api.post(endpoint, data);
      toast.success("Dados salvos com sucesso!");
      
      // Update local state if we added a new client or project
      if (endpoint === 'clients' || endpoint === 'projects') {
        fetchInitialData();
      }
      
      if (onSuccess) onSuccess();
    } catch (error: any) {
      toast.error(`Erro ao salvar: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return { 
    clients, 
    projects, 
    loading, 
    submitData 
  };
}
