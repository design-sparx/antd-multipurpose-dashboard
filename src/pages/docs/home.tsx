import { Card, Container, PageHeader } from '../../components';
import { Card as AntdCard, Button, Col, Row } from 'antd';
import {
  FileTextOutlined,
  AppstoreOutlined,
  BookOutlined,
} from '@ant-design/icons';
import { trackEvent } from '../../utils/analytics';
import { useEffect } from 'react';

const Meta = AntdCard.Meta;

export const DocsPage = () => {
  useEffect(() => {
    trackEvent('view', 'docs', 'index');
  }, []);

  return (
    <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
      <PageHeader title="UI Examples &amp; Scenarios" />
      <div className="docs-intro">
        <p>
          Interactive examples and page scenarios for shared UI components and
          dashboard pages. Built for both users and agents to explore the design
          system across all four styles (clean, glassmorphic, neumorphic, bold).
        </p>
      </div>
      <Row gutter={[0, 32]} style={{ marginTop: 32 }}>
        <Col xs={24} md={12} lg={8}>
          <Card
            title="Components"
            extra={
              <Button icon={<AppstoreOutlined />} type="text">
                Browse
              </Button>
            }
            style={{ height: '100%' }}
          >
            <Meta
              description={
                'Usage examples, props, variants, and states for every shared component. Co-located .example.tsx demos render inline.'
              }
            />
          </Card>
        </Col>
        <Col xs={24} md={12} lg={8}>
          <Card
            title="Page Scenarios"
            extra={
              <Button icon={<BookOutlined />} type="text">
                Browse
              </Button>
            }
            style={{ height: '100%' }}
          >
            <Meta
              description={
                'End-to-end page flows across dashboards, corporate, user-account, and authentication pages.'
              }
            />
          </Card>
        </Col>
        <Col xs={24} md={12} lg={8}>
          <Card
            title="Design Styles"
            extra={
              <Button icon={<FileTextOutlined />} type="text">
                Preview
              </Button>
            }
            style={{ height: '100%' }}
          >
            <Meta
              description={
                'Clean, glassmorphic, neumorphic, and bold — toggle any example to see how it renders across all four styles.'
              }
            />
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
