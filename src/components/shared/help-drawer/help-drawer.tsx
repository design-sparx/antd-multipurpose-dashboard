import { Tooltip, Drawer, Button } from 'antd';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { ReactNode, useState } from 'react';
import { trackEvent } from '../../../utils/analytics';
import { PageHeader } from '../page-header/page-header';
import { Card } from '../card/card';

type HelpDrawerProps = {
  trigger?: ReactNode;
  title: string;
  content: ReactNode;
  docsPath?: string;
  analyticsLabel?: string;
  open?: boolean;
  onClose?: () => void;
};

export const HelpDrawer = ({
  trigger,
  title,
  content,
  docsPath,
  analyticsLabel = 'tooltip',
  open: controlledOpen,
  onClose: onControlledClose,
}: HelpDrawerProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;

  const handleOpen = () => {
    trackEvent('click', 'docs', analyticsLabel);
    if (!isControlled) {
      setInternalOpen(true);
    }
  };

  const handleClose = () => {
    if (isControlled) {
      onControlledClose?.();
    } else {
      setInternalOpen(false);
    }
  };

  const defaultTrigger = (
    <Tooltip title="How to use this">
      <Button
        icon={<QuestionCircleOutlined />}
        type="text"
        size="small"
        onClick={handleOpen}
      />
    </Tooltip>
  );

  return (
    <>
      {trigger ?? defaultTrigger}
      <Drawer
        title={title}
        placement="right"
        size="medium"
        open={open}
        onClose={handleClose}
        mask={{ closable: true }}
      >
        <PageHeader title={title} />
        <Card style={{ marginBottom: 16 }}>{content}</Card>
        {docsPath && (
          <a
            href={docsPath}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginTop: 8, display: 'inline-block' }}
          >
            View full documentation{' '}
            <span style={{ marginLeft: 4 }}>&rarr;</span>
          </a>
        )}
      </Drawer>
    </>
  );
};

export default HelpDrawer;
