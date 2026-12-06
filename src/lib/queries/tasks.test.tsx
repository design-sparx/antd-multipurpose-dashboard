import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

vi.mock('../../services/api/apiClient', () => ({
  apiRequest: {
    get: vi.fn(),
  },
}));

import { useTasks } from './tasks';
import { apiRequest } from '../../services/api/apiClient';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

const mockGet = vi.mocked(apiRequest.get);

const mockTask = {
  id: 'task-1',
  name: 'Design review',
  description: 'Review the dashboard design',
  priority: 1,
  due_date: '2024-12-01',
  assigned_to: 'user-1',
  status: 1,
  notes: '',
  category: 1,
  duration: 0,
  completed_date: '',
  color: 1,
};

describe('useTasks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
  });

  it('returns task data on success', async () => {
    mockGet.mockResolvedValue([mockTask]);

    const { result } = renderHook(() => useTasks(), { wrapper });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual([mockTask]);
  });

  it('sets the error state when the request fails', async () => {
    mockGet.mockRejectedValue(new Error('network error'));

    const { result } = renderHook(() => useTasks(), { wrapper });
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toBeInstanceOf(Error);
  });
});
