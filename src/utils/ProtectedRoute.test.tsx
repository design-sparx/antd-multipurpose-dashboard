import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}));

import { ProtectedRoute } from './ProtectedRoute';
import { useAuth } from '../contexts/AuthContext';
import type { AuthContextType } from '../contexts/AuthContext';

const mockUseAuth = vi.mocked(useAuth);

const renderProtectedRoute = (auth: Partial<AuthContextType>) => {
  mockUseAuth.mockReturnValue(auth as AuthContextType);
  render(
    <MemoryRouter initialEntries={['/dashboards/default']}>
      <ProtectedRoute>
        <div data-testid="children">Protected content</div>
      </ProtectedRoute>
    </MemoryRouter>
  );
};

describe('ProtectedRoute', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders children when the user is authenticated', () => {
    renderProtectedRoute({ isAuthenticated: true, isLoading: false });

    expect(screen.getByTestId('children')).toBeInTheDocument();
  });

  it('does not render children when the user is not authenticated', () => {
    renderProtectedRoute({ isAuthenticated: false, isLoading: false });

    expect(screen.queryByTestId('children')).not.toBeInTheDocument();
  });

  it('does not render children while auth is still loading', () => {
    renderProtectedRoute({ isAuthenticated: false, isLoading: true });

    expect(screen.queryByTestId('children')).not.toBeInTheDocument();
  });
});
