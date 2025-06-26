import { Spacing } from '@constants/common';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function ScrambleIcon(props) {
  const size = props?.size ?? Spacing.xLarge3;
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M22.4 22.4v0a3.2 3.2 0 01-3.2 3.2h-2.4M10.4 10.401v0a3.2 3.2 0 013.2-3.2H16"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M24.6 9.6a2.2 2.2 0 11-4.4 0 2.2 2.2 0 014.4 0z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={2}
      />
      <Path
        d="M23.6 15.201h-2.4a2 2 0 00-2 2v2h5.4a1 1 0 001-1v-1a2 2 0 00-2-2z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Path
        d="M11.8 16a2.2 2.2 0 11-4.4 0 2.2 2.2 0 014.4 0z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={2}
      />
      <Path
        d="M10.8 21.602H8.4a2 2 0 00-2 2v2h5.4a1 1 0 001-1v-1a2 2 0 00-2-2z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default ScrambleIcon;
