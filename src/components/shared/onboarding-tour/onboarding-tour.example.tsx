import { useState } from 'react';
import { OnboardingTour } from '../';
import { Button } from 'antd';

const steps = [
  {
    target: () =>
      document.querySelector('.ant-layout-sider') as HTMLElement | null,
    title: 'Navigation Sidebar',
    description: 'Access all dashboards from the sidebar.',
  },
  {
    target: () =>
      document.querySelector('.ant-input-search') as HTMLElement | null,
    title: 'Quick Search',
    description: 'Search pages with Ctrl+K.',
  },
];

export const OnboardingTourExample = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{ padding: 24, display: 'flex', gap: 16, flexDirection: 'column' }}
    >
      <Button type="primary" onClick={() => setOpen(true)}>
        Open Onboarding Tour
      </Button>
      <OnboardingTour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
};

export default OnboardingTourExample;
