import React, { forwardRef } from 'react';
import IconBase from '../Icon';
import { IconProps } from '../types';

const Info = forwardRef<SVGSVGElement, IconProps>((props, ref) => (
  <IconBase ref={ref} viewBox="0 0 24 24" aria-label="info" {...props}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
  </IconBase>
));

Info.displayName = 'ZenIconInfo';
export default Info;
