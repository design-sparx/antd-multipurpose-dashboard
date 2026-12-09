import { Card } from '../';

export const CardExample = () => (
  <Card title="Basic Card" extra={<span>v1</span>} style={{ marginBottom: 16 }}>
    <p>
      Card content goes here. Supports standard antd Card props like{' '}
      <code>title</code>, <code>extra</code>, <code>bordered</code>, and{' '}
      <code>loading</code>.
    </p>
  </Card>
);

export default CardExample;
