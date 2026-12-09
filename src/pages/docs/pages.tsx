import { Container, PageHeader } from '../../components';
import { Button, List } from 'antd';
import { trackEvent } from '../../utils/analytics';
import { useEffect } from 'react';

const PAGES = [
  {
    name: 'Default Dashboard',
    path: '/dashboards/default',
    desc: 'Analytics overview with stats, tasks, and notifications.',
  },
  {
    name: 'Projects Dashboard',
    path: '/dashboards/projects',
    desc: 'Project pipeline with carousel cards and filters.',
  },
  {
    name: 'Ecommerce Dashboard',
    path: '/dashboards/ecommerce',
    desc: 'Sales metrics, orders, and product performance.',
  },
  {
    name: 'Marketing Dashboard',
    path: '/dashboards/marketing',
    desc: 'Campaign performance and channel attribution.',
  },
  {
    name: 'Social Dashboard',
    path: '/dashboards/social',
    desc: 'Social feed, engagement, and audience growth.',
  },
  {
    name: 'Analytics Dashboard',
    path: '/dashboards/analytics',
    desc: 'Deep-dive metrics and trend visualizations.',
  },
  {
    name: 'Healthcare Dashboard',
    path: '/dashboards/healthcare',
    desc: 'Patient records, appointments, and care metrics.',
  },
  {
    name: 'Finance Dashboard',
    path: '/dashboards/finance',
    desc: 'Financial statements, transactions, and budgets.',
  },
  {
    name: 'Corporate About',
    path: '/corporate/about',
    desc: 'Company information and team overview.',
  },
  {
    name: 'User Profile Details',
    path: '/user-profile/details',
    desc: 'User account information and preferences.',
  },
  {
    name: 'User Profile Security',
    path: '/user-profile/security',
    desc: 'Password, 2FA, and session management.',
  },
];

type PageItem = { name: string; path: string; desc: string };

export const DocsPagesPage = () => {
  useEffect(() => {
    trackEvent('view', 'docs', 'pages');
  }, []);

  return (
    <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
      <PageHeader title="Page Scenarios" />
      <List
        itemLayout="horizontal"
        dataSource={PAGES}
        renderItem={(item: PageItem) => (
          <List.Item>
            <List.Item.Meta
              avatar={
                <Button
                  type="text"
                  onClick={() =>
                    trackEvent(
                      'click',
                      'docs',
                      `page-${item.name.toLowerCase().replace(' ', '-')}`
                    )
                  }
                >
                  {item.name}
                </Button>
              }
              title={item.name}
              description={item.desc}
            />
          </List.Item>
        )}
      />
    </Container>
  );
};
