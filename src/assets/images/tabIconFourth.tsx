import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

function TabFourthIcon({ color, ...props }) {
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
        fillRule="evenodd"
        clipRule="evenodd"
        d="M30 23a7 7 0 11-14 0 7 7 0 0114 0zm-8.133-3.183l-1.784.756 1.63 3.91h4.903v-1.95H23l-1.133-2.716z"
        fill={color}
      />
      <Path
        d="M24 14v-4a3 3 0 00-3-3H7a3 3 0 00-3 3v10a3 3 0 003 3h7"
        stroke={color}
        strokeWidth={2}
      />
      <Path
        d="M5.17 9A3.001 3.001 0 018 7h12c1.306 0 2.418.835 2.83 2H5.17z"
        fill={color}
        stroke={color}
        strokeWidth={2}
      />
      <Rect x={7} y={15} width={2} height={2} rx={1} fill={color} />
      <Rect x={11} y={15} width={2} height={2} rx={1} fill={color} />
      <Rect x={11} y={12} width={2} height={2} rx={1} fill={color} />
      <Rect x={15} y={12} width={2} height={2} rx={1} fill={color} />
      <Rect x={15} y={15} width={2} height={2} rx={1} fill={color} />
      <Rect x={19} y={12} width={2} height={2} rx={1} fill={color} />
      <Rect x={7} y={18} width={2} height={2} rx={1} fill={color} />
      <Rect x={11} y={18} width={2} height={2} rx={1} fill={color} />
    </Svg>
  );
}

export default TabFourthIcon;
