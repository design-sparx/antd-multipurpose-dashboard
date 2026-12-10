import { CommandPalette } from '../';

const items = [
  {
    key: 'dashboard',
    label: 'Default Dashboard',
    path: '/dashboards/default',
    category: 'Dashboards',
  },
  {
    key: 'projects',
    label: 'Projects Dashboard',
    path: '/dashboards/projects',
    category: 'Dashboards',
  },
  {
    key: 'settings',
    label: 'Settings',
    path: '/user-profile/settings',
    category: 'Profile',
  },
  {
    key: 'profile',
    label: 'Profile Details',
    path: '/user-profile/details',
    category: 'Profile',
  },
];

export const CommandPaletteExample = () => <CommandPalette items={items} />;

export default CommandPaletteExample;
