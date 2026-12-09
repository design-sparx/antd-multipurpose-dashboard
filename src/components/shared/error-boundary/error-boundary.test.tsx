import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

import { ErrorBoundary } from './error-boundary';

describe('ErrorBoundary', () => {
  beforeEach(() => {
    consoleError.mockClear();
  });

  afterAll(() => {
    consoleError.mockRestore();
  });

  it('renders children when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div data-testid="content">hello</div>
      </ErrorBoundary>
    );

    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  it('renders the error fallback when a child throws during render', () => {
    const Throwing = () => {
      throw new Error('something broke');
    };

    render(
      <ErrorBoundary>
        <Throwing />
      </ErrorBoundary>
    );

    expect(screen.getByText(/oops/i)).toBeInTheDocument();
    expect(screen.getByText(/something broke/i)).toBeInTheDocument();
    expect(screen.getByText(/try again/i)).toBeInTheDocument();
  });

  it('resets and re-renders children when retry is clicked', () => {
    let shouldThrow = true;
    const Flaky = () => {
      if (shouldThrow) {
        throw new Error('broke');
      }
      return <div data-testid="recovered">recovered</div>;
    };

    render(
      <ErrorBoundary>
        <Flaky />
      </ErrorBoundary>
    );

    expect(screen.getByText(/oops/i)).toBeInTheDocument();
    expect(screen.queryByTestId('recovered')).not.toBeInTheDocument();

    shouldThrow = false;
    fireEvent.click(screen.getByText(/try again/i));

    expect(screen.getByTestId('recovered')).toBeInTheDocument();
    expect(screen.queryByText(/oops/i)).not.toBeInTheDocument();
  });
});
