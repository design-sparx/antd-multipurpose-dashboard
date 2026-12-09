import { useState } from 'react';
import {
  GetStartedCard,
  NotificationsCard,
  PageHeader,
  TasksChartCard,
  TasksListCard,
  WeeklyActivityCard,
  HelpDrawer,
} from '../../components';
import { Button, Col, Row } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import { Helmet } from 'react-helmet-async';
import { useStylesContext } from '../../contexts';
import { useTasks, useProjects, useNotifications } from '../../lib/queries';
import { Projects } from '../../types';
import { ACTIVITY_DATA, CARD_PROPS, TASKS_DATA } from './default-data';
import { DashboardFiltersDrawer } from './DashboardFiltersDrawer';
import { ProjectCarouselCard } from './ProjectCarouselCard';
import { StatCards } from './StatCards';
import WeeklyActivityCardExample from '../../components/dashboard/default/weekly-activity-card/weekly-activity-card.example';
import TasksChartCardExample from '../../components/dashboard/default/tasks-chart-card/tasks-chart-card.example';
import NotificationsCardExample from '../../components/dashboard/default/notifications-card.example';

export const DefaultDashboardPage = () => {
  const stylesContext = useStylesContext();
  const [filterOpen, setFilterOpen] = useState(false);

  const {
    data: tasksListDataRaw,
    error: tasksListError,
    isLoading: tasksListLoading,
  } = useTasks();
  const tasksListData = tasksListDataRaw ?? [];

  const {
    data: projectsDataRaw,
    error: projectsError,
    isLoading: projectsLoading,
  } = useProjects();
  const projectsData = projectsDataRaw ?? [];

  const {
    data: notificationsDataRaw,
    error: notificationsError,
    isLoading: notificationsLoading,
  } = useNotifications();
  const notificationsData = notificationsDataRaw ?? [];

  return (
    <div>
      <Helmet>
        <title>Default | Antd Dashboard</title>
      </Helmet>
      <PageHeader
        title="default dashboard"
        extra={[
          <Button
            key="filter"
            icon={<FilterOutlined />}
            onClick={() => setFilterOpen(true)}
          >
            Filters
          </Button>,
        ]}
      />
      <Row {...stylesContext?.rowProps}>
        <Col xs={24} lg={16}>
          <GetStartedCard {...CARD_PROPS} />
        </Col>
        <Col xs={12} lg={8}>
          <StatCards />
        </Col>

        <Col xs={24} lg={12}>
          <WeeklyActivityCard data={ACTIVITY_DATA} />
          <HelpDrawer
            title="Weekly Activity Chart"
            content={<WeeklyActivityCardExample />}
            docsPath="/docs/components/weekly-activity-card"
            analyticsLabel="tooltip-weekly-activity"
          />
        </Col>
        <Col xs={24} lg={12}>
          <TasksChartCard data={TASKS_DATA} />
          <HelpDrawer
            title="Tasks Chart"
            content={<TasksChartCardExample />}
            docsPath="/docs/components/tasks-chart-card"
            analyticsLabel="tooltip-tasks-chart"
          />
        </Col>

        <Col span={24}>
          <TasksListCard
            data={tasksListData}
            error={tasksListError}
            loading={tasksListLoading}
          />
        </Col>

        <Col xs={24} sm={12} lg={8}>
          <ProjectCarouselCard
            title="Ongoing projects"
            filterStatus={(o: Projects) =>
              o.status.toLowerCase() === 'in progress'
            }
            projectsData={projectsData}
            projectsError={projectsError?.toString() ?? undefined}
            projectsLoading={projectsLoading}
          />
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <ProjectCarouselCard
            title="Queued projects"
            filterStatus={(o: Projects) => o.status.toLowerCase() === 'on hold'}
            projectsData={projectsData}
            projectsError={projectsError?.toString() ?? undefined}
            projectsLoading={projectsLoading}
          />
        </Col>
        <Col xs={24} lg={8}>
          <NotificationsCard
            data={notificationsData}
            error={notificationsError}
            loading={notificationsLoading}
          />
          <HelpDrawer
            title="Notifications Card"
            content={<NotificationsCardExample />}
            docsPath="/docs/components/notifications-card"
            analyticsLabel="tooltip-notifications-card"
          />
        </Col>
      </Row>
      <DashboardFiltersDrawer
        filterOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
      />
    </div>
  );
};
