import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';

function Players({ color = '#7F7D84', ...props }) {
  return (
    <Svg
      width={18}
      height={15}
      viewBox="0 0 18 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G stroke={color}>
        <Path
          d="M6.5 5a2 2 0 11-4 0 2 2 0 014 0z"
          fill={color}
          strokeWidth={2}
        />
        <Path
          d="M7 10H2a1 1 0 00-1 1v3h6a1 1 0 001-1v-2a1 1 0 00-1-1z"
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
        <G fill={color}>
          <Path d="M15.5 3a2 2 0 11-4 0 2 2 0 014 0z" strokeWidth={2} />
          <Path
            d="M16 8h-5a1 1 0 00-1 1v2.5h6a1 1 0 001-1V9a1 1 0 00-1-1z"
            strokeMiterlimit={10}
            strokeLinecap="round"
          />
        </G>
      </G>
    </Svg>
  );
}

export default Players;
