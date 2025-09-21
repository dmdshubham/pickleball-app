import * as React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

function PluCircleIcon(props) {
  return (
    <Svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Rect width={28} height={28} rx={14} fill="#5925DC" />
      <Path
        d="M14 8.75v10.5M8.75 14h10.5"
        stroke="#fff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default PluCircleIcon;
