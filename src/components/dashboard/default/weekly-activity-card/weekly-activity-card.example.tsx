import { WeeklyActivityCard } from '../';

const ACTIVITY_DATA = [
  { day: 'Monday', value: 10 },
  { day: 'Tuesday', value: 22 },
  { day: 'Wednesday', value: 25 },
  { day: 'Thursday', value: 26 },
  { day: 'Friday', value: 15 },
  { day: 'Saturday', value: 12 },
  { day: 'Sunday', value: 3 },
];

export const WeeklyActivityCardExample = () => (
  <WeeklyActivityCard data={ACTIVITY_DATA} />
);

export default WeeklyActivityCardExample;
