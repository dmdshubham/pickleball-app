import { Spacing } from '@constants/common';
import * as React from 'react';
import Svg, { G, Ellipse, Path, Circle } from 'react-native-svg';

function SingleElimination(props) {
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
        <Ellipse
          cx={2.4}
          cy={2.4}
          rx={2.4}
          ry={2.4}
          transform="matrix(-1 0 0 1 12 5.6)"
        />
        <Path
          d="M9.2 12h1.2a1.6 1.6 0 011.6 1.6.8.8 0 01-.8.8h-4V14a2 2 0 012-2z"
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
          transform="matrix(-1 0 0 1 23.2 16.799)"
        />
        <Path
          d="M20.4 23.2h1.2a1.6 1.6 0 011.6 1.6.8.8 0 01-.8.8h-4v-.4a2 2 0 012-2z"
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
      </G>
      <G stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
        <Path d="M12.8 20l-5.6 5.6M12.8 25.6L7.2 20" />
      </G>
      <Path
        d="M23.25 10.4a3.25 3.25 0 11-6.5 0 3.25 3.25 0 016.5 0z"
        stroke="currentColor"
        strokeWidth={1.5}
      />
    </Svg>
  );
}

export default SingleElimination;
