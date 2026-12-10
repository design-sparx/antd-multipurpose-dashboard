import { NotificationsCard } from '../../notifications/notifications-card/notifications-card';
import type { Notifications } from '../../../types/notifications';

const MOCK_NOTIFICATIONS: Notifications[] = [
  {
    notification_id: 'n1',
    user_id: 'u1',
    user: 'Jane Doe',
    notification_type: 'info',
    notification_date: '2 hours ago',
    notification_message: 'New project assigned',
    is_read: false,
    is_deleted: false,
    notification_category: 'project',
    notification_image: '',
    color: '#1890ff',
  },
  {
    notification_id: 'n2',
    user_id: 'u1',
    user: 'Jane Doe',
    notification_type: 'success',
    notification_date: '5 hours ago',
    notification_message: 'Report generated',
    is_read: true,
    is_deleted: false,
    notification_category: 'report',
    notification_image: '',
    color: '#52c41a',
  },
];

export const NotificationsCardExample = () => (
  <NotificationsCard data={MOCK_NOTIFICATIONS} />
);

export default NotificationsCardExample;
