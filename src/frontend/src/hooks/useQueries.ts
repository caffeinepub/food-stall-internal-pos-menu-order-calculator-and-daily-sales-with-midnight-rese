import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActorContext } from '@/contexts/ActorContext';
import type { MenuItem, SalesDay, Order } from '../backend';

// Menu queries
export function useMenu() {
  const { actor, isInitializing, identityKey } = useActorContext();

  return useQuery<MenuItem[]>({
    queryKey: ['menu', identityKey],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMenu();
    },
    enabled: !!actor && !isInitializing,
    staleTime: 30000, // Consider data fresh for 30 seconds
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}

export function useAddMenuItem() {
  const { actor, identityKey } = useActorContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, price }: { name: string; price: number }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addMenuItem(name, price);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu', identityKey] });
    },
  });
}

export function useUpdateMenuItem() {
  const { actor, identityKey } = useActorContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, price }: { name: string; price: number }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateMenuItem(name, price);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu', identityKey] });
    },
  });
}

export function useDeleteMenuItem() {
  const { actor, identityKey } = useActorContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteMenuItem(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu', identityKey] });
    },
  });
}

// Order mutations
export function useCreateOrder() {
  const { actor, identityKey } = useActorContext();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (items: Array<[string, bigint]>) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createOrder(items);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dailySales', identityKey] });
      queryClient.invalidateQueries({ queryKey: ['salesHistory', identityKey] });
    },
  });
}

// Sales queries
export function useDailySales() {
  const { actor, isInitializing, identityKey } = useActorContext();

  return useQuery<{ orders: Order[]; totalSales: number }>({
    queryKey: ['dailySales', identityKey],
    queryFn: async () => {
      if (!actor) return { orders: [], totalSales: 0 };
      return actor.getDailySales();
    },
    enabled: !!actor && !isInitializing,
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}

export function useSalesHistory() {
  const { actor, isInitializing, identityKey } = useActorContext();

  return useQuery<SalesDay[]>({
    queryKey: ['salesHistory', identityKey],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSalesHistory();
    },
    enabled: !!actor && !isInitializing,
    staleTime: 30000,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
}
