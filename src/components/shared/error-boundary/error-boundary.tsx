import { Component, ErrorInfo, ReactNode } from 'react';
import { Button, Result, Typography } from 'antd';

const { Paragraph } = Typography;

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
  error: Error | null;
};

/**
 * React error boundary that catches render/commit errors in its subtree
 * (complementing react-router `errorElement`, which only catches route
 * render errors). Displays a themed error fallback and offers a retry.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(_error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', _error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    const { children } = this.props;
    const { hasError, error } = this.state;

    if (hasError) {
      return (
        <Result
          status="error"
          title="Oops!"
          subTitle="An unexpected error occurred."
          extra={[
            <Button type="primary" key="retry" onClick={this.handleReset}>
              Try again
            </Button>,
          ]}
        >
          <div className="desc">
            <Paragraph>{error?.message ?? 'Something went wrong'}</Paragraph>
          </div>
        </Result>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
