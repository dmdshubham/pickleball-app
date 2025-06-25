import { Spacing } from '@constants/common';
import * as React from 'react';
import Svg, { Ellipse, Path, Circle } from 'react-native-svg';

function RoundRobinIcon(props) {
  const size = props?.size ?? Spacing.xLarge3;

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Ellipse
        cx={3.2}
        cy={3.2}
        rx={3.2}
        ry={3.2}
        transform="matrix(-1 0 0 1 26.4 12.8)"
        fill="currentColor"
      />
      <Path
        d="M22 21.602h2.4a2 2 0 012 2v1a1 1 0 01-1 1H20v-2a2 2 0 012-2z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Circle
        cx={3.2}
        cy={3.2}
        r={2.2}
        transform="matrix(-1 0 0 1 12.8 6.4)"
        stroke="currentColor"
        strokeWidth={2}
      />
      <Path
        d="M8.4 15.201h2.4a2 2 0 012 2v1a1 1 0 01-1 1H6.4v-2a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Path
        d="M6.4 23h-1v2h1v-2zm20-12.4h1v-2h-1v2zM11.2 23a1 1 0 100 2v-2zM8 25a1 1 0 100-2v2zm13.2-14.4a1 1 0 100-2v2zm3.2-2a1 1 0 100 2v-2zm-4 1v-1 1zM11.2 25h1.2v-2h-1.2v2zm-4.8 0H8v-2H6.4v2zm14-14.4h.8v-2h-.8v2zm4 0h2v-2h-2v2zm-7 9.4v-6.4h-2V20h2zm3-11.4a5 5 0 00-5 5h2a3 3 0 013-3v-2zm-8 16.4a5 5 0 005-5h-2a3 3 0 01-3 3v2z"
        fill="currentColor"
      />
    </Svg>
  );
}

export default RoundRobinIcon;
