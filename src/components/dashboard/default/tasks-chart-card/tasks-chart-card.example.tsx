import { TasksChartCard } from '../';

const TASKS_DATA = [
  { day: 'Monday', value: 33, status: 'new' },
  { day: 'Tuesday', value: 44, status: 'new' },
  { day: 'Wednesday', value: 35, status: 'new' },
  { day: 'Thursday', value: 55, status: 'new' },
  { day: 'Friday', value: 49, status: 'new' },
  { day: 'Saturday', value: 63, status: 'new' },
  { day: 'Sunday', value: 72, status: 'new' },
];

export const TasksChartCardExample = () => <TasksChartCard data={TASKS_DATA} />;

export default TasksChartCardExample;
