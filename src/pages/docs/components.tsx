import { Container, PageHeader } from '../../components';
import { Button, List } from 'antd';
import { AppstoreOutlined } from '@ant-design/icons';
import { trackEvent } from '../../utils/analytics';
import { useEffect, useState } from 'react';

const COMPONENTS = [
  {
    name: 'Card',
    path: 'card',
    desc: 'Flexible content container with border-radius tokens.',
  },
  {
    name: 'Container',
    path: 'container',
    desc: 'Responsive centered width container.',
  },
  {
    name: 'PageHeader',
    path: 'page-header',
    desc: 'Page title with optional actions and divider.',
  },
  {
    name: 'TimelineCard',
    path: 'timeline-card',
    desc: 'Card with timeline activity items.',
  },
  {
    name: 'Announcements',
    path: 'announcements',
    desc: 'Stagger-reveal announcement feed.',
  },
  { name: 'Logo', path: 'logo', desc: 'Brand logo with chip-wrapped text.' },
  {
    name: 'UserAvatar',
    path: 'user-avatar',
    desc: 'User profile avatar with status.',
  },
];

export const DocsComponentsPage = () => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    trackEvent('view', 'docs', 'components');
  }, []);

  const filtered = COMPONENTS.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
      <PageHeader
        title="Components"
        extra={
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Button
              icon={<AppstoreOutlined />}
              type="text"
              onClick={() => setQuery('')}
            >
              Clear
            </Button>
          </div>
        }
      />
      <List
        itemLayout="horizontal"
        dataSource={filtered}
        renderItem={(item) => (
          <List.Item>
            <List.Item.Meta
              avatar={
                <Button
                  type="text"
                  onClick={() => {
                    trackEvent('click', 'docs', `component-${item.path}`);
                  }}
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
      {filtered.length === 0 && (
        <div
          style={{
            padding: 40,
            textAlign: 'center',
            color: 'rgba(0,0,0,0.45)',
          }}
        >
          No components match "{query}".
        </div>
      )}
    </Container>
  );
};
