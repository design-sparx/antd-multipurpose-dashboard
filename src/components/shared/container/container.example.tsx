import { Container } from '../';

export const ContainerExample = () => (
  <Container style={{ border: '1px dashed var(--split-color)', padding: 24 }}>
    <p>
      Responsive centered container. Width adjusts by breakpoint (1320px /
      1140px / 960px / 720px / 100%).
    </p>
  </Container>
);

export default ContainerExample;
