import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import ReactGA from 'react-ga4';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Flex, Spin } from 'antd';

import App from './App';
import './i18n';
import './index.css';
import { store, persistor } from './redux/store';
import { AuthProvider } from './contexts/AuthContext';

const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// eslint-disable-next-line react-refresh/only-export-components
function PersistLoading() {
  return (
    <Flex align="center" justify="center" style={{ height: '100vh' }}>
      <Spin size="large" />
    </Flex>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (gaId) {
      ReactGA.initialize(gaId);
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <PersistGate loading={<PersistLoading />} persistor={persistor}>
        <Provider store={store}>
          <AuthProvider>{children}</AuthProvider>
        </Provider>
      </PersistGate>
    </QueryClientProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Providers>
      <App />
    </Providers>
  </React.StrictMode>
);
