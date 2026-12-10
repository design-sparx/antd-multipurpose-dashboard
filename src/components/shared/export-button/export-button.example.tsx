import { ExportButton } from '../';

const data = [
  { id: 1, name: 'Item A', value: 100 },
  { id: 2, name: 'Item B', value: 250 },
  { id: 3, name: 'Item C', value: 400 },
];

const columns = [
  { title: 'ID', dataIndex: 'id' },
  { title: 'Name', dataIndex: 'name' },
  { title: 'Value', dataIndex: 'value' },
];

export const ExportButtonExample = () => (
  <ExportButton data={data} filename="sample-data" columns={columns} />
);

export default ExportButtonExample;
