/**
 * Mock Endpoint Mapper
 * Maps production API endpoints to mock JSON files using a type-safe registry.
 */

import {
  getMockFilePath,
  isKnownMockEndpoint,
  MOCK_FILE_MAP,
  MockEndpointPath,
} from './typed-mock-endpoints';

/**
 * Check if a string is numeric
 */
function isNumeric(str: string): boolean {
  return !isNaN(Number(str)) && !isNaN(parseFloat(str));
}

/**
 * Check if a string is a UUID
 */
function isUUID(str: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
}

/**
 * Convert production API endpoint to mock file path.
 * Type-safe overload: known MockEndpointPath always returns a string.
 * @param endpoint - The production API endpoint
 * @returns The mock file path, or null if no mapping exists
 */
export function convertToMockEndpoint(endpoint: MockEndpointPath): string;
export function convertToMockEndpoint(endpoint: string): string | null;
export function convertToMockEndpoint(endpoint: string): string | null {
  // Remove query parameters if any
  const cleanEndpoint = endpoint.split('?')[0];

  // Remove trailing slash
  const normalizedEndpoint = cleanEndpoint.replace(/\/$/, '');

  // Try exact match against the typed registry
  if (isKnownMockEndpoint(normalizedEndpoint)) {
    return getMockFilePath(normalizedEndpoint);
  }

  // Try to match patterns for detail endpoints (e.g., /antd/products/123)
  const pathParts = normalizedEndpoint.split('/');

  // If the last part looks like an ID (number or UUID), try the base path
  const lastPart = pathParts[pathParts.length - 1];
  if (lastPart && (isNumeric(lastPart) || isUUID(lastPart))) {
    const basePath = pathParts.slice(0, -1).join('/');
    if (isKnownMockEndpoint(basePath)) {
      return getMockFilePath(basePath);
    }
  }

  // For unmatched endpoints, try to find a partial match
  for (const key of Object.keys(MOCK_FILE_MAP)) {
    if (normalizedEndpoint.startsWith(key + '/')) {
      return MOCK_FILE_MAP[key as MockEndpointPath];
    }
  }

  // No mapping found: return null so the caller can fall back to live API
  return null;
}

/**
 * Check if an endpoint should use mock data
 * Some endpoints might be mock-only (not implemented in backend yet)
 */
export const isMockOnlyEndpoint = (endpoint: string): boolean => {
  const mockOnlyEndpoints = [
    '/antd/notifications',
    '/antd/session-activity',
    '/antd/timeline-activity',
  ];

  return mockOnlyEndpoints.some((mockEndpoint) =>
    endpoint.startsWith(mockEndpoint)
  );
};
