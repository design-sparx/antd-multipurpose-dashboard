import { Card, Container, PageHeader } from '../../components';
import { Button, Col, Row, Space } from 'antd';
import { Typography } from 'antd';
import { trackEvent } from '../../utils/analytics';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AccessibilityExample from '../../components/shared/accessibility/accessibility.example';
import AdvancedTableExample from '../../components/shared/advanced-table/advanced-table.example';
import AnnouncementsExample from '../../components/shared/announcements/announcements.example';
import BackBtnExample from '../../components/shared/back-btn/back-btn.example';
import CardExample from '../../components/shared/card/card.example';
import CommandPaletteExample from '../../components/shared/command-palette/command-palette.example';
import ContainerExample from '../../components/shared/container/container.example';
import ErrorBoundaryExample from '../../components/shared/error-boundary/error-boundary.example';
import ExportButtonExample from '../../components/shared/export-button/export-button.example';
import FlexExample from '../../components/shared/flex/flex.example';
import GuestFooterExample from '../../components/shared/guest-footer/guest-footer.example';
import LanguageSwitcherExample from '../../components/shared/language-switcher/language-switcher.example';
import LoaderExample from '../../components/shared/loader/loader.example';
import LogoExample from '../../components/shared/logo/logo.example';
import MobileTabBarExample from '../../components/shared/mobile-tab-bar/mobile-tab-bar.example';
import MoreMenuExample from '../../components/shared/more-menu/more-menu.example';
import NProgressExample from '../../components/shared/nprogress/nprogress.example';
import OnboardingTourExample from '../../components/shared/onboarding-tour/onboarding-tour.example';
import PageHeaderExample from '../../components/shared/page-header/page-header.example';
import RecentReleasesExample from '../../components/shared/recent-releases/recent-releases.example';
import RefreshBtnExample from '../../components/shared/refresh-btn/refresh-btn.example';
import SkeletonLoaderExample from '../../components/shared/skeleton/skeleton-loader.example';
import StyleSwitcherExample from '../../components/shared/style-switcher/style-switcher.example';
import TimelineCardExample from '../../components/shared/timeline-card/timeline-card.example';
import UserAvatarExample from '../../components/shared/user-avatar/user-avatar.example';

const COMPONENT_EXAMPLES: Record<string, () => JSX.Element> = {
  accessibility: AccessibilityExample,
  'advanced-table': AdvancedTableExample,
  announcements: AnnouncementsExample,
  'back-btn': BackBtnExample,
  card: CardExample,
  'command-palette': CommandPaletteExample,
  container: ContainerExample,
  'error-boundary': ErrorBoundaryExample,
  'export-button': ExportButtonExample,
  flex: FlexExample,
  'guest-footer': GuestFooterExample,
  'language-switcher': LanguageSwitcherExample,
  loader: LoaderExample,
  logo: LogoExample,
  'mobile-tab-bar': MobileTabBarExample,
  'more-menu': MoreMenuExample,
  nprogress: NProgressExample,
  'onboarding-tour': OnboardingTourExample,
  'page-header': PageHeaderExample,
  'recent-releases': RecentReleasesExample,
  'refresh-btn': RefreshBtnExample,
  'skeleton-loader': SkeletonLoaderExample,
  'style-switcher': StyleSwitcherExample,
  'timeline-card': TimelineCardExample,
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
            <div style={{ padding: 24 }}>
              <Example />
            </div>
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
