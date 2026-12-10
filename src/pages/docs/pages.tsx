import { Container, PageHeader } from '../../components';
import { Button, List } from 'antd';
import { trackEvent } from '../../utils/analytics';
import { useEffect } from 'react';

const PAGES = [
  // ── DASHBOARDS ──
  {
    name: 'Default Dashboard',
    path: '/dashboards/default',
    desc: 'Analytics overview with stats, tasks, notifications, and weekly activity cards.',
  },
  {
    name: 'Projects Dashboard',
    path: '/dashboards/projects',
    desc: 'Project pipeline with carousel cards, filters, and status tracking.',
  },
  {
    name: 'Ecommerce Dashboard',
    path: '/dashboards/ecommerce',
    desc: 'Sales metrics, order management, and product performance.',
  },
  {
    name: 'Marketing Dashboard',
    path: '/dashboards/marketing',
    desc: 'Campaign performance, channel attribution, and lead conversion.',
  },
  {
    name: 'Social Dashboard',
    path: '/dashboards/social',
    desc: 'Social feed, engagement metrics, and audience growth.',
  },
  {
    name: 'Bidding Dashboard',
    path: '/dashboards/bidding',
    desc: 'Auction listings, creator stats, and bid tracking.',
  },
  {
    name: 'Learning Dashboard',
    path: '/dashboards/learning',
    desc: 'Course progress, enrollment, and study statistics.',
  },
  {
    name: 'Logistics Dashboard',
    path: '/dashboards/logistics',
    desc: 'Delivery tracking, fleet management, and route analytics.',
  },
  {
    name: 'Analytics Dashboard',
    path: '/dashboards/analytics',
    desc: 'Deep-dive metrics, trend visualizations, and data exploration.',
  },
  {
    name: 'Healthcare Dashboard',
    path: '/dashboards/healthcare',
    desc: 'Patient records, appointments, and care delivery metrics.',
  },
  {
    name: 'Finance Dashboard',
    path: '/dashboards/finance',
    desc: 'Financial statements, transaction history, and budget tracking.',
  },
  // ── CORPORATE ──
  {
    name: 'Corporate About',
    path: '/corporate/about',
    desc: 'Company information, mission, and team overview.',
  },
  {
    name: 'Corporate Team',
    path: '/corporate/team',
    desc: 'Team member profiles and roles.',
  },
  {
    name: 'Corporate FAQs',
    path: '/corporate/faqs',
    desc: 'Frequently asked questions and answers.',
  },
  {
    name: 'Corporate Contact',
    path: '/corporate/contact',
    desc: 'Contact form and support information.',
  },
  {
    name: 'Corporate Pricing',
    path: '/corporate/pricing',
    desc: 'Pricing plans and subscription tiers.',
  },
  {
    name: 'Corporate License',
    path: '/corporate/license',
    desc: 'Software license terms and compliance.',
  },
  // ── USER ACCOUNT ──
  {
    name: 'User Profile Details',
    path: '/user-profile/details',
    desc: 'User account information and personal details.',
  },
  {
    name: 'User Profile Preferences',
    path: '/user-profile/preferences',
    desc: 'User preferences and display settings.',
  },
  {
    name: 'User Profile Information',
    path: '/user-profile/information',
    desc: 'Personal information and profile data.',
  },
  {
    name: 'User Profile Security',
    path: '/user-profile/security',
    desc: 'Password management, 2FA, and session control.',
  },
  {
    name: 'User Profile Activity',
    path: '/user-profile/activity',
    desc: 'User activity history and recent actions.',
  },
  {
    name: 'User Profile Actions',
    path: '/user-profile/actions',
    desc: 'Account actions and management tasks.',
  },
  {
    name: 'User Profile Help',
    path: '/user-profile/help',
    desc: 'Help center and support resources.',
  },
  {
    name: 'User Profile Feedback',
    path: '/user-profile/feedback',
    desc: 'Feedback submission and suggestions.',
  },
  {
    name: 'User Profile Settings',
    path: '/user-profile/settings',
    desc: 'Account settings and configuration.',
  },
  // ── AUTHENTICATION ──
  {
    name: 'Sign In',
    path: '/auth/signin',
    desc: 'User login form with email and password.',
  },
  {
    name: 'Sign Up',
    path: '/auth/signup',
    desc: 'User registration and account creation.',
  },
  {
    name: 'Welcome',
    path: '/auth/welcome',
    desc: 'Welcome page for new users.',
  },
  {
    name: 'Verify Email',
    path: '/auth/verify-email',
    desc: 'Email verification flow.',
  },
  {
    name: 'Password Reset',
    path: '/auth/password-reset',
    desc: 'Password recovery and reset form.',
  },
  {
    name: 'OTP Auth',
    path: '/auth/otp-auth',
    desc: 'Two-factor authentication via OTP.',
  },
  {
    name: 'Account Deactivate',
    path: '/auth/account-delete',
    desc: 'Account deactivation and deletion flow.',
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
            <a
              href={item.path}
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
