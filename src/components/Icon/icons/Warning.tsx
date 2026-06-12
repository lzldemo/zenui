import React, { forwardRef } from 'react';
import IconBase from '../Icon';
import { IconProps } from '../types';

const Warning = forwardRef<SVGSVGElement, IconProps>((props, ref) => (
  <IconBase ref={ref} viewBox="0 0 24 24" aria-label="warning" {...props}>
    <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
  </IconBase>
));

Warning.displayName = 'ZenIconWarning';
export default Warning;
