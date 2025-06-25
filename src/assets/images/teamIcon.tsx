import { Spacing } from '@constants/common';
import * as React from 'react';
import Svg, { G, Circle, Path } from 'react-native-svg';

function TeamIcon(props) {
  const size = props?.size ?? Spacing.xLarge3;

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G fill="currentColor">
        <Circle
          cx={2.4}
          cy={2.4}
          r={2.4}
          transform="matrix(-1 0 0 1 18.4 4.8)"
        />
        <Path
          d="M15.6 11.202h1.2a1.6 1.6 0 011.6 1.6.8.8 0 01-.8.8h-4v-.4a2 2 0 012-2z"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
      </G>
      <G stroke="currentColor" strokeWidth={1.5}>
        <Circle
          cx={2.4}
          cy={2.4}
          r={1.65}
          transform="matrix(-1 0 0 1 18.4 18.4)"
        />
        <Path
          d="M15.6 24.801h1.2a1.6 1.6 0 011.6 1.6.8.8 0 01-.8.8h-4v-.4a2 2 0 012-2z"
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
      </G>
      <G fill="currentColor" stroke="currentColor" strokeWidth={1.5}>
        <Circle
          cx={2.4}
          cy={2.4}
          r={1.65}
          transform="matrix(-1 0 0 1 27.2 12)"
        />
        <Path
          d="M24.4 18.4h1.2a1.6 1.6 0 011.6 1.6.8.8 0 01-.8.8h-4v-.4a2 2 0 012-2z"
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
      </G>
      <G stroke="currentColor" strokeWidth={1.5}>
        <Path d="M5.55 14.4a1.65 1.65 0 103.3 0 1.65 1.65 0 00-3.3 0z" />
        <Path
          d="M6.8 18.4H8A1.6 1.6 0 019.6 20a.8.8 0 01-.8.8h-4v-.4a2 2 0 012-2z"
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
      </G>
    </Svg>
  );
}

export default TeamIcon;
