import { useState } from 'react';
import { StyleSwitcher } from '../';
import { Button } from 'antd';

export const StyleSwitcherExample = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{ padding: 24, display: 'flex', gap: 16, flexDirection: 'column' }}
    >
      <Button type="primary" onClick={() => setOpen(true)}>
        Open Appearance Switcher
      </Button>
      <StyleSwitcher open={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default StyleSwitcherExample;
