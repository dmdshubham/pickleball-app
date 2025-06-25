import { Spacing } from '@constants/common';
import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function DoubleElimination(props) {
  const size = props?.size ?? Spacing.xLarge3;

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Circle
        cx="4.5"
        cy="4.5"
        r="4.5"
        transform="matrix(-1 0 0 1 11 0)"
        fill="currentColor"
      />
      <Path
        d="M3 12L10 12C11.1046 12 12 12.8954 12 14L12 19C12 19.5523 11.5523 20 11 20L1 20L1 14C0.999999 12.8954 1.89543 12 3 12Z"
        stroke="currentColor"
        stroke-width="2"
        stroke-miterlimit="10"
        stroke-linecap="round"
      />
      <Path
        d="M24 1L17.0004 7.99963"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      />
      <Path
        d="M24 7.99963L17 1"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      />
      <Path
        d="M24 13L17.0004 19.9996"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      />
      <Path
        d="M24 19.9996L17 13"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      />
    </Svg>
  );
}

export default DoubleElimination;
