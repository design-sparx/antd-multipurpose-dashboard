import { NProgress, NSpinner } from '../';

export const NProgressExample = () => (
  <div style={{ padding: 24 }}>
    <NProgress isAnimating />
    <p>Progress bar at top of page.</p>
    <NSpinner />
    <p>Spinner indicator.</p>
  </div>
);

export default NProgressExample;
