import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useApiClient } from './useApiClient';
import { handleApiError } from './common';
import { ExpenseCreate, ExpenseUpdate } from './__generated';

// Hook for fetching all expenses of a trip
export const useExpenses = (tripId: string) => {
  const apiClient = useApiClient();

  return useQuery({
    queryKey: ['expenses', tripId],
    queryFn: async () => {
      try {
        const response = await apiClient.expenses.tripsTripIdExpensesGet(
          tripId
        );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    enabled: !!tripId,
  });
};

// Hook for fetching a specific expense of a trip
export const useExpense = (tripId: string, expenseId: string) => {
  const apiClient = useApiClient();

  return useQuery({
    queryKey: ['expense', tripId, expenseId],
    queryFn: async () => {
      try {
        const response =
          await apiClient.expenses.tripsTripIdExpensesExpenseIdGet(
            tripId,
            expenseId
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    enabled: !!tripId && !!expenseId,
  });
};

// Hook for creating a new expense for a trip
export const useCreateExpense = (tripId: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['createExpense', tripId],
    mutationFn: async (expense: ExpenseCreate) => {
      try {
        const response = await apiClient.expenses.tripsTripIdExpensesPost(
          tripId,
          expense
        );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: () => {
      // Invalidate expenses list and trip data
      queryClient.invalidateQueries({ queryKey: ['expenses', tripId] });
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
    },
  });
};

// Hook for updating an expense
export const useUpdateExpense = (tripId: string, expenseId: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['updateExpense', tripId, expenseId],
    mutationFn: async (update: ExpenseUpdate) => {
      try {
        const response =
          await apiClient.expenses.tripsTripIdExpensesExpenseIdPut(
            tripId,
            expenseId,
            update
          );
        return response.data;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: (data) => {
      // Update cache directly
      queryClient.setQueryData(['expense', tripId, expenseId], data);
      // Also invalidate the list
      queryClient.invalidateQueries({ queryKey: ['expenses', tripId] });
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
    },
  });
};

// Hook for deleting an expense
export const useDeleteExpense = (tripId: string) => {
  const queryClient = useQueryClient();
  const apiClient = useApiClient();

  return useMutation({
    mutationKey: ['deleteExpense', tripId],
    mutationFn: async (expenseId: string) => {
      try {
        await apiClient.expenses.tripsTripIdExpensesExpenseIdDelete(
          tripId,
          expenseId
        );
        return expenseId;
      } catch (error) {
        throw new Error(handleApiError(error));
      }
    },
    onSuccess: (expenseId) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: ['expense', tripId, expenseId] });
      // Invalidate the list
      queryClient.invalidateQueries({ queryKey: ['expenses', tripId] });
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
    },
  });
};
