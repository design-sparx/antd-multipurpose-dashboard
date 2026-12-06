/**
 * Logistics Query Module
 * Contains all logistics-related types, API functions, and React Query hooks
 * Includes: trucks, deliveries, delivery requests, and delivery analytics
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
} from '@tanstack/react-query';
import { useMutationError } from './use-mutation-error';
import { apiRequest } from '../../services/api/apiClient';
import { API_ENDPOINTS } from '../../services/api/endpoints';

// ==================== TYPES ====================

export interface TruckDto {
  truck_id?: string;
  license_plate?: string;
  model?: string;
  capacity: number;
  status?: string;
  driver?: string;
  current_location?: string;
}

export interface TruckDeliveryDto {
  delivery_id?: string;
  truck_id?: string;
  origin?: string;
  destination?: string;
  scheduled_date?: string;
  actual_delivery_date?: string;
  status?: string;
  distance?: number;
}

export interface TruckDeliveryRequestDto {
  request_id?: string;
  customer_id?: string;
  pickup_location?: string;
  delivery_location?: string;
  requested_date?: string;
  cargo?: string;
  status?: string;
  assigned_truck_id?: string;
}

export interface DeliveryAnalyticDto {
  analytic_id?: string;
  date?: string;
  total_deliveries: number;
  successful_deliveries: number;
  failed_deliveries: number;
  average_delivery_time: number;
  total_distance: number;
}

// ==================== QUERY KEYS ====================

export const truckKeys = {
  all: ['trucks'] as const,
  lists: () => [...truckKeys.all, 'list'] as const,
  details: () => [...truckKeys.all, 'detail'] as const,
  detail: (id: string) => [...truckKeys.details(), id] as const,
};

export const deliveryKeys = {
  all: ['deliveries'] as const,
  lists: () => [...deliveryKeys.all, 'list'] as const,
  details: () => [...deliveryKeys.all, 'detail'] as const,
  detail: (id: string) => [...deliveryKeys.details(), id] as const,
};

export const deliveryRequestKeys = {
  all: ['delivery-requests'] as const,
  lists: () => [...deliveryRequestKeys.all, 'list'] as const,
  details: () => [...deliveryRequestKeys.all, 'detail'] as const,
  detail: (id: string) => [...deliveryRequestKeys.details(), id] as const,
};

export const deliveryAnalyticsKeys = {
  all: ['delivery-analytics'] as const,
  lists: () => [...deliveryAnalyticsKeys.all, 'list'] as const,
  details: () => [...deliveryAnalyticsKeys.all, 'detail'] as const,
  detail: (id: string) => [...deliveryAnalyticsKeys.details(), id] as const,
};

// ==================== API FUNCTIONS ====================

const logisticsApi = {
  trucks: {
    getAll: () => apiRequest.get(API_ENDPOINTS.DASHBOARD.TRUCKS.LIST),
    getById: (id: string) =>
      apiRequest.get(API_ENDPOINTS.DASHBOARD.TRUCKS.GET(id)),
    create: (data: Partial<TruckDto>) =>
      apiRequest.post(API_ENDPOINTS.DASHBOARD.TRUCKS.CREATE, data),
    update: (id: string, data: Partial<TruckDto>) =>
      apiRequest.put(API_ENDPOINTS.DASHBOARD.TRUCKS.UPDATE(id), data),
    delete: (id: string) =>
      apiRequest.delete(API_ENDPOINTS.DASHBOARD.TRUCKS.DELETE(id)),
  },
  deliveries: {
    getAll: () => apiRequest.get(API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERIES.LIST),
    getById: (id: string) =>
      apiRequest.get(API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERIES.GET(id)),
    create: (data: Partial<TruckDeliveryDto>) =>
      apiRequest.post(API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERIES.CREATE, data),
    update: (id: string, data: Partial<TruckDeliveryDto>) =>
      apiRequest.put(API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERIES.UPDATE(id), data),
    delete: (id: string) =>
      apiRequest.delete(API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERIES.DELETE(id)),
  },
  deliveryRequests: {
    getAll: () =>
      apiRequest.get(API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERY_REQUESTS.LIST),
    getById: (id: string) =>
      apiRequest.get(API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERY_REQUESTS.GET(id)),
    create: (data: Partial<TruckDeliveryRequestDto>) =>
      apiRequest.post(
        API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERY_REQUESTS.CREATE,
        data
      ),
    update: (id: string, data: Partial<TruckDeliveryRequestDto>) =>
      apiRequest.put(
        API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERY_REQUESTS.UPDATE(id),
        data
      ),
    delete: (id: string) =>
      apiRequest.delete(
        API_ENDPOINTS.DASHBOARD.TRUCK_DELIVERY_REQUESTS.DELETE(id)
      ),
  },
  analytics: {
    getAll: () =>
      apiRequest.get(API_ENDPOINTS.DASHBOARD.DELIVERY_ANALYTICS.LIST),
    getById: (id: string) =>
      apiRequest.get(API_ENDPOINTS.DASHBOARD.DELIVERY_ANALYTICS.GET(id)),
    create: (data: Partial<DeliveryAnalyticDto>) =>
      apiRequest.post(API_ENDPOINTS.DASHBOARD.DELIVERY_ANALYTICS.CREATE, data),
    update: (id: string, data: Partial<DeliveryAnalyticDto>) =>
      apiRequest.put(
        API_ENDPOINTS.DASHBOARD.DELIVERY_ANALYTICS.UPDATE(id),
        data
      ),
    delete: (id: string) =>
      apiRequest.delete(API_ENDPOINTS.DASHBOARD.DELIVERY_ANALYTICS.DELETE(id)),
  },
};

// ==================== TRUCKS QUERY HOOKS ====================

export const useTrucks = (
  options?: Omit<UseQueryOptions<TruckDto[]>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: truckKeys.all,
    queryFn: async () => (await logisticsApi.trucks.getAll()) as TruckDto[],
    ...options,
  });
};

export const useTruck = (id: string) => {
  return useQuery({
    queryKey: truckKeys.detail(id),
    queryFn: () => logisticsApi.trucks.getById(id),
    enabled: !!id,
  });
};

export const useCreateTruck = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: logisticsApi.trucks.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: truckKeys.all });
    },
    onError: showError,
  });
};

export const useUpdateTruck = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<TruckDto> }) =>
      logisticsApi.trucks.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: truckKeys.all });
      queryClient.invalidateQueries({
        queryKey: truckKeys.detail(variables.id),
      });
    },
    onError: showError,
  });
};

export const useDeleteTruck = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: logisticsApi.trucks.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: truckKeys.all });
    },
    onError: showError,
  });
};

// ==================== DELIVERIES QUERY HOOKS ====================

export const useDeliveries = (
  options?: Omit<UseQueryOptions<TruckDeliveryDto[]>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: deliveryKeys.all,
    queryFn: async () =>
      (await logisticsApi.deliveries.getAll()) as TruckDeliveryDto[],
    ...options,
  });
};

export const useDelivery = (id: string) => {
  return useQuery({
    queryKey: deliveryKeys.detail(id),
    queryFn: () => logisticsApi.deliveries.getById(id),
    enabled: !!id,
  });
};

export const useCreateDelivery = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: logisticsApi.deliveries.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliveryKeys.all });
    },
    onError: showError,
  });
};

export const useUpdateDelivery = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<TruckDeliveryDto>;
    }) => logisticsApi.deliveries.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: deliveryKeys.all });
      queryClient.invalidateQueries({
        queryKey: deliveryKeys.detail(variables.id),
      });
    },
    onError: showError,
  });
};

export const useDeleteDelivery = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: logisticsApi.deliveries.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliveryKeys.all });
    },
    onError: showError,
  });
};

// ==================== DELIVERY REQUESTS QUERY HOOKS ====================

export const useDeliveryRequests = (
  options?: Omit<
    UseQueryOptions<TruckDeliveryRequestDto[]>,
    'queryKey' | 'queryFn'
  >
) => {
  return useQuery({
    queryKey: deliveryRequestKeys.all,
    queryFn: async () =>
      (await logisticsApi.deliveryRequests.getAll()) as TruckDeliveryRequestDto[],
    ...options,
  });
};

export const useDeliveryRequest = (id: string) => {
  return useQuery({
    queryKey: deliveryRequestKeys.detail(id),
    queryFn: () => logisticsApi.deliveryRequests.getById(id),
    enabled: !!id,
  });
};

export const useCreateDeliveryRequest = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: logisticsApi.deliveryRequests.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliveryRequestKeys.all });
    },
    onError: showError,
  });
};

export const useUpdateDeliveryRequest = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<TruckDeliveryRequestDto>;
    }) => logisticsApi.deliveryRequests.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: deliveryRequestKeys.all });
      queryClient.invalidateQueries({
        queryKey: deliveryRequestKeys.detail(variables.id),
      });
    },
    onError: showError,
  });
};

export const useDeleteDeliveryRequest = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: logisticsApi.deliveryRequests.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliveryRequestKeys.all });
    },
    onError: showError,
  });
};

// ==================== DELIVERY ANALYTICS QUERY HOOKS ====================

export const useDeliveryAnalytics = (
  options?: Omit<UseQueryOptions<DeliveryAnalyticDto[]>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: deliveryAnalyticsKeys.all,
    queryFn: async () =>
      (await logisticsApi.analytics.getAll()) as DeliveryAnalyticDto[],
    ...options,
  });
};

export const useDeliveryAnalytic = (id: string) => {
  return useQuery({
    queryKey: deliveryAnalyticsKeys.detail(id),
    queryFn: () => logisticsApi.analytics.getById(id),
    enabled: !!id,
  });
};

export const useCreateDeliveryAnalytic = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: logisticsApi.analytics.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliveryAnalyticsKeys.all });
    },
    onError: showError,
  });
};

export const useUpdateDeliveryAnalytic = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<DeliveryAnalyticDto>;
    }) => logisticsApi.analytics.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: deliveryAnalyticsKeys.all });
      queryClient.invalidateQueries({
        queryKey: deliveryAnalyticsKeys.detail(variables.id),
      });
    },
    onError: showError,
  });
};

export const useDeleteDeliveryAnalytic = () => {
  const queryClient = useQueryClient();
  const showError = useMutationError();

  return useMutation({
    mutationFn: logisticsApi.analytics.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: deliveryAnalyticsKeys.all });
    },
    onError: showError,
  });
};
