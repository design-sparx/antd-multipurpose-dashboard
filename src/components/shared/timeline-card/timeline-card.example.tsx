import { TimelineCard } from '../';

const MOCK_DATA = [
  {
    user_id: 'u1',
    activity_type: 'create',
    timestamp: '2 hours ago',
    post_id: 'p1',
    post_content: 'New project created',
    comment_id: 0,
    comment_content: '',
    like_count: 0,
    location: 'Office',
    device_type: 'desktop',
  },
  {
    user_id: 'u2',
    activity_type: 'join',
    timestamp: '5 hours ago',
    post_id: 'p2',
    post_content: 'Team member joined',
    comment_id: 0,
    comment_content: '',
    like_count: 0,
    location: 'Remote',
    device_type: 'mobile',
  },
  {
    user_id: 'u1',
    activity_type: 'generate',
    timestamp: '1 day ago',
    post_id: 'p3',
    post_content: 'Report generated',
    comment_id: 0,
    comment_content: '',
    like_count: 0,
    location: 'Office',
    device_type: 'tablet',
  },
];

export const TimelineCardExample = () => <TimelineCard data={MOCK_DATA} />;

export default TimelineCardExample;
