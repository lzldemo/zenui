import React, { forwardRef } from 'react';
import IconBase from '../Icon';
import { IconProps } from '../types';

const Delete = forwardRef<SVGSVGElement, IconProps>((props, ref) => (
  <IconBase ref={ref} viewBox="0 0 24 24" aria-label="delete" {...props}>
    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
  </IconBase>
));

Delete.displayName = 'ZenIconDelete';
export default Delete;
