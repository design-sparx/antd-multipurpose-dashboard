import { Card, Container, PageHeader } from '../../components';
import { Button, Col, Row, Space } from 'antd';
import { Typography } from 'antd';
import { trackEvent } from '../../utils/analytics';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CardExample from '../../components/shared/card/card.example';
import ContainerExample from '../../components/shared/container/container.example';
import PageHeaderExample from '../../components/shared/page-header/page-header.example';
import TimelineCardExample from '../../components/shared/timeline-card/timeline-card.example';
import AnnouncementsExample from '../../components/shared/announcements/announcements.example';
import LogoExample from '../../components/shared/logo/logo.example';
import UserAvatarExample from '../../components/shared/user-avatar/user-avatar.example';

const COMPONENT_EXAMPLES: Record<string, () => JSX.Element> = {
  card: CardExample,
  container: ContainerExample,
  'page-header': PageHeaderExample,
  'timeline-card': TimelineCardExample,
  announcements: AnnouncementsExample,
  logo: LogoExample,
  'user-avatar': UserAvatarExample,
};

export const DocsComponentPage = () => {
  const { component } = useParams<{ component: string }>();
  const [style, setStyle] = useState<
    'clean' | 'glassmorphic' | 'neumorphic' | 'bold'
  >('clean');

  useEffect(() => {
    if (component) {
      trackEvent('view', 'docs', `component-${component}`);
    }
  }, [component]);

  const Example = COMPONENT_EXAMPLES[component || ''];

  if (!component || !Example) {
    return (
      <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
        <PageHeader title={`Component: ${component || 'unknown'}`} />
        <Card
          title="Not found"
          style={{
            padding: 40,
            textAlign: 'center',
            color: 'rgba(0,0,0,0.45)',
          }}
        >
          No example available for "{component}". Browse the{' '}
          <a href="/docs/components">components list</a>.
        </Card>
      </Container>
    );
  }

  return (
    <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
      <PageHeader
        title={`Component: ${component}`}
        extra={
          <Space>
            <Button
              type="text"
              onClick={() => setStyle('clean')}
              style={{
                borderColor:
                  style === 'clean' ? 'var(--primary-color)' : undefined,
              }}
            >
              Clean
            </Button>
            <Button
              type="text"
              onClick={() => setStyle('glassmorphic')}
              style={{
                borderColor:
                  style === 'glassmorphic' ? 'var(--primary-color)' : undefined,
              }}
            >
              Glassmorphic
            </Button>
            <Button
              type="text"
              onClick={() => setStyle('neumorphic')}
              style={{
                borderColor:
                  style === 'neumorphic' ? 'var(--primary-color)' : undefined,
              }}
            >
              Neumorphic
            </Button>
            <Button
              type="text"
              onClick={() => setStyle('bold')}
              style={{
                borderColor:
                  style === 'bold' ? 'var(--primary-color)' : undefined,
              }}
            >
              Bold
            </Button>
          </Space>
        }
      />
      <Row gutter={[0, 32]}>
        <Col xs={24} lg={16}>
          <Card title="Example" style={{ marginBottom: 24 }}>
            <div style={{ padding: 24 }}>{Example()}</div>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Code" style={{ marginBottom: 24 }}>
            <Typography.Text
              style={{
                fontSize: 12,
                fontFamily: 'monospace',
                whiteSpace: 'pre-wrap',
                background: '#f5f5f5',
                padding: 16,
                borderRadius: 8,
                display: 'block',
              }}
            >
              {`import { ${component} } from '@/components/shared';\n\n<${component} />`}
            </Typography.Text>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
