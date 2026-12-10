import { Container, PageHeader } from '../../components';
import { Button, List } from 'antd';
import { trackEvent } from '../../utils/analytics';
import { useEffect } from 'react';

const COMPONENTS = [
  {
    name: 'Accessibility',
    path: 'accessibility',
    desc: 'Skip-to-content link and screen-reader announcer.',
  },
  {
    name: 'Advanced Table',
    path: 'advanced-table',
    desc: 'Feature-rich table with pagination, sorting, filtering, and export.',
  },
  {
    name: 'Announcements',
    path: 'announcements',
    desc: 'Stagger-reveal announcement feed.',
  },
  {
    name: 'Back Button',
    path: 'back-btn',
    desc: 'Navigate to the previous page.',
  },
  {
    name: 'Card',
    path: 'card',
    desc: 'Flexible content container with border-radius tokens.',
  },
  {
    name: 'Command Palette',
    path: 'command-palette',
    desc: 'Ctrl+K searchable page/action launcher.',
  },
  {
    name: 'Container',
    path: 'container',
    desc: 'Responsive centered width container.',
  },
  {
    name: 'Error Boundary',
    path: 'error-boundary',
    desc: 'React error boundary with retry fallback.',
  },
  {
    name: 'Export Button',
    path: 'export-button',
    desc: 'CSV/JSON export dropdown.',
  },
  {
    name: 'Flex',
    path: 'flex',
    desc: 'Layout helper with gap, justify, align.',
  },
  {
    name: 'Guest Footer',
    path: 'guest-footer',
    desc: 'Three-column marketing footer.',
  },
  {
    name: 'Language Switcher',
    path: 'language-switcher',
    desc: 'Locale dropdown selector.',
  },
  { name: 'Loader', path: 'loader', desc: 'Loading skeleton card.' },
  { name: 'Logo', path: 'logo', desc: 'Brand logo with chip-wrapped text.' },
  {
    name: 'Mobile Tab Bar',
    path: 'mobile-tab-bar',
    desc: 'Bottom mobile navigation bar.',
  },
  { name: 'More Menu', path: 'more-menu', desc: 'Overflow action dropdown.' },
  {
    name: 'NProgress',
    path: 'nprogress',
    desc: 'Top progress bar and spinner.',
  },
  {
    name: 'Onboarding Tour',
    path: 'onboarding-tour',
    desc: 'Guided product tour.',
  },
  {
    name: 'Page Header',
    path: 'page-header',
    desc: 'Page title with optional actions and divider.',
  },
  {
    name: 'Recent Releases',
    path: 'recent-releases',
    desc: 'Changelog release cards.',
  },
  { name: 'Refresh Button', path: 'refresh-btn', desc: 'Page reload button.' },
  {
    name: 'Skeleton Loader',
    path: 'skeleton-loader',
    desc: 'Card/table/paragraph skeleton variants.',
  },
  {
    name: 'Style Switcher',
    path: 'style-switcher',
    desc: 'Appearance customization drawer.',
  },
  {
    name: 'Timeline Card',
    path: 'timeline-card',
    desc: 'Card with timeline activity items.',
  },
  {
    name: 'User Avatar',
    path: 'user-avatar',
    desc: 'User profile avatar with status.',
  },
];

type ComponentItem = { name: string; path: string; desc: string };

export const DocsComponentsPage = () => {
  useEffect(() => {
    trackEvent('view', 'docs', 'components');
  }, []);

  return (
    <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
      <PageHeader title="Components" />
      <List
        itemLayout="horizontal"
        dataSource={COMPONENTS}
        renderItem={(item: ComponentItem) => (
          <List.Item>
            <a
              href={`/docs/components/${item.path}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <List.Item.Meta
                avatar={<Button type="text">{item.name}</Button>}
                title={item.name}
                description={item.desc}
              />
            </a>
          </List.Item>
        )}
      />
    </Container>
  );
};
