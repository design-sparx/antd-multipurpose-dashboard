import { AdvancedTable } from '../';

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Status', dataIndex: 'status', key: 'status' },
  { title: 'Updated', dataIndex: 'updated', key: 'updated' },
];

const dataSource = [
  { id: 1, name: 'Analytics Dashboard', status: 'active', updated: '2h ago' },
  { id: 2, name: 'Ecommerce Orders', status: 'pending', updated: '5h ago' },
  { id: 3, name: 'User Management', status: 'active', updated: '1d ago' },
  { id: 4, name: 'Finance Reports', status: 'archived', updated: '3d ago' },
];

export const AdvancedTableExample = () => (
  <AdvancedTable
    title="Advanced Table"
    columns={columns}
    dataSource={dataSource}
    paginated
    pageSize={10}
    exportable
    refreshable
    extra={<span>Table actions</span>}
  />
);

export default AdvancedTableExample;
