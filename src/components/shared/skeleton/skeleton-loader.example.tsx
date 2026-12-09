import { SkeletonLoader } from '../';

export const SkeletonLoaderExample = () => (
  <div
    style={{ padding: 24, display: 'flex', gap: 24, flexDirection: 'column' }}
  >
    <SkeletonLoader variant="card" />
    <SkeletonLoader variant="table" />
    <SkeletonLoader variant="paragraph" />
  </div>
);

export default SkeletonLoaderExample;
