import * as React from 'react';
import Svg, { G, Path, Defs, Circle } from 'react-native-svg';

function TabFifthIcon({ color, ...props }) {
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M27 22v1h2v-1h-2zm-3-3h1v-2h-1v2zm3 2v1h2v-1h-2zm-2-2a2 2 0 012 2h2a4 4 0 00-4-4v2z"
        fill={color}
      />
      <Path
        d="M7 18v0a3 3 0 00-3 3v1"
        stroke={color}
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="square"
      />
      <Circle cx={16} cy={9} r={4} fill={color}/>
      <Circle cx={24.5} cy={12.5} r={2.5} stroke={color} strokeWidth={2} />
      <Circle cx={7.5} cy={12.5} r={2.5} stroke={color} strokeWidth={2} />
      <Path
        d="M21 25v-6a3 3 0 00-3-3h-4a3 3 0 00-3 3v6"
        stroke={color}
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Path d="M3 23h26v1a3 3 0 01-3 3H6a3 3 0 01-3-3v-1z" fill={color} />
    </Svg>
  );
}

export default TabFifthIcon;
