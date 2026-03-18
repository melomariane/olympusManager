import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import { toast } from 'sonner';

export function useClients() {
  return useQuery({
    queryKey: ['clients'],
    queryFn: () => api.get('clients')
  });
}

export function useCreateClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newClient: any) => api.post('clients', newClient),
    onSuccess: () => {
      toast.success("Cliente salvo com sucesso!");
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
    onError: (error: any) => {
      toast.error(`Erro ao salvar cliente: ${error.message}`);
    }
  });
}
