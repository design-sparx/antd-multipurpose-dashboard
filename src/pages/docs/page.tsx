import { Card, Container, PageHeader } from '../../components';
import { Button } from 'antd';
import { trackEvent } from '../../utils/analytics';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

const PAGE_SCENARIOS: Record<string, { title: string; desc: string }> = {
  'default-dashboard': {
    title: 'Default Dashboard',
    desc: 'Analytics overview with stats, tasks, notifications, and weekly activity cards.',
  },
  'projects-dashboard': {
    title: 'Projects Dashboard',
    desc: 'Project pipeline with carousel cards, filters, and status tracking.',
  },
  'ecommerce-dashboard': {
    title: 'Ecommerce Dashboard',
    desc: 'Sales metrics, order management, and product performance.',
  },
  'marketing-dashboard': {
    title: 'Marketing Dashboard',
    desc: 'Campaign performance, channel attribution, and lead conversion.',
  },
  'social-dashboard': {
    title: 'Social Dashboard',
    desc: 'Social feed, engagement metrics, and audience growth.',
  },
  'analytics-dashboard': {
    title: 'Analytics Dashboard',
    desc: 'Deep-dive metrics, trend visualizations, and data exploration.',
  },
  'healthcare-dashboard': {
    title: 'Healthcare Dashboard',
    desc: 'Patient records, appointments, and care delivery metrics.',
  },
  'finance-dashboard': {
    title: 'Finance Dashboard',
    desc: 'Financial statements, transaction history, and budget tracking.',
  },
  'corporate-about': {
    title: 'Corporate About',
    desc: 'Company information, mission, and team overview.',
  },
  'user-profile-details': {
    title: 'User Profile Details',
    desc: 'User account information, personal details, and preferences.',
  },
  'user-profile-security': {
    title: 'User Profile Security',
    desc: 'Password management, two-factor authentication, and session control.',
  },
};

export const DocsPagePage = () => {
  const { page } = useParams<{ page: string }>();

  useEffect(() => {
    if (page) {
      trackEvent('view', 'docs', `page-${page}`);
    }
  }, [page]);

  const scenario = PAGE_SCENARIOS[page || ''];

  if (!scenario) {
    return (
      <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
        <PageHeader title={`Page: ${page || 'unknown'}`} />
        <Card
          title="Not found"
          style={{
            padding: 40,
            textAlign: 'center',
            color: 'rgba(0,0,0,0.45)',
          }}
        >
          No scenario available for "{page}". Browse the{' '}
          <a href="/docs/pages">page scenarios list</a>.
        </Card>
      </Container>
    );
  }

  return (
    <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
      <PageHeader title={`Page Scenario: ${scenario.title}`} />
      <Card style={{ padding: 40, textAlign: 'center' }}>
        <h2 style={{ fontSize: 24, marginBottom: 16 }}>{scenario.title}</h2>
        <p
          style={{ fontSize: 16, color: 'rgba(0,0,0,0.65)', marginBottom: 24 }}
        >
          {scenario.desc}
        </p>
        <Button
          type="primary"
          href={
            Object.entries(PAGE_SCENARIOS).find(
              ([, v]) => v.title === scenario.title
            )?.[0]
          }
        >
          Open Page
        </Button>
      </Card>
    </Container>
  );
};
