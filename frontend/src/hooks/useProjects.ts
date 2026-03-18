import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import { toast } from 'sonner';

export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: () => api.get('projects')
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newProject: any) => api.post('projects', newProject),
    onSuccess: () => {
      toast.success("Projeto criado com sucesso!");
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
    onError: (error: any) => {
      toast.error(`Erro ao criar projeto: ${error.message}`);
    }
  });
}
