import { useState } from 'react';
import { ErrorBoundary } from '../';
import { Button } from 'antd';

export const ErrorBoundaryExample = () => {
  const [trigger, setTrigger] = useState(false);

  const MaybeThrow = () => {
    if (trigger) {
      throw new Error('Example error boundary demo');
    }
    return <p>This content renders normally.</p>;
  };

  return (
    <ErrorBoundary>
      <div
        style={{
          padding: 24,
          display: 'flex',
          gap: 16,
          flexDirection: 'column',
        }}
      >
        <MaybeThrow />
        <Button type="primary" onClick={() => setTrigger(true)}>
          Trigger Error
        </Button>
      </div>
    </ErrorBoundary>
  );
};

export default ErrorBoundaryExample;
