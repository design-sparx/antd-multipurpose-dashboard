import { PageHeader } from '../';
import { Button } from 'antd';

export const PageHeaderExample = () => (
  <PageHeader
    title="Dashboard Overview"
    extra={<Button type="primary">Add New</Button>}
  />
);

export default PageHeaderExample;
