import { App } from 'antd';
import { handleApiError } from '../../services/api/apiClient';

/**
 * Centralized error surfacing for mutations.
 * Captures the themed `message` API during render (inside AntdApp) so
 * mutation `onError` callbacks can display errors without static imports.
 */
export const useMutationError = () => {
  const { message } = App.useApp();

  return (error: unknown): void => {
    message.error(handleApiError(error).message);
  };
};
