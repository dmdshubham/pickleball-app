import * as React from 'react';
import Svg, { G, Ellipse, Path, Circle } from 'react-native-svg';

function ClubIcon(props) {
  return (
    <Svg
      width={17}
      height={16}
      viewBox="0 0 17 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G fill="#D9F518">
        <Ellipse
          cx={2.4}
          cy={2.4}
          rx={2.4}
          ry={2.4}
          transform="matrix(-1 0 0 1 15.8 5.279)"
        />
        <Path
          d="M13 11.879h.8a2 2 0 012 2 1 1 0 01-1 1H11v-1a2 2 0 012-2z"
          stroke="#D9F518"
          strokeWidth={1.5}
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
      </G>
      <G stroke="#D9F518" strokeWidth={1.5}>
        <Circle
          cx={2.4}
          cy={2.4}
          r={1.65}
          transform="matrix(-1 0 0 1 5.6 .479)"
        />
        <Path
          d="M2.8 7.08h.8a2 2 0 012 2 1 1 0 01-1 1H.8v-1a2 2 0 012-2z"
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
      </G>
      <Path
        d="M.8 12.929H.05v1.5H.8v-1.5zm15-9.3h.75v-1.5h-.75v1.5zm-11.4 9.3a.75.75 0 000 1.5v-1.5zm-2.4 1.5a.75.75 0 000-1.5v1.5zm12.3-12.3a.75.75 0 000 1.5v-1.5zM.8 14.429H2v-1.5H.8v1.5zm13.5-10.8h1.5v-1.5h-1.5v1.5zm-5.25 6.15v-3.3h-1.5v3.3h1.5zm2.85-7.65a4.35 4.35 0 00-4.35 4.35h1.5a2.85 2.85 0 012.85-2.85v-1.5zm-7.5 12.3a4.65 4.65 0 004.65-4.65h-1.5a3.15 3.15 0 01-3.15 3.15v1.5z"
        fill="#D9F518"
      />
    </Svg>
  );
}

export default ClubIcon;
