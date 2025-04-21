import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function AgeRate({ color = '#7F7D84', ...props }) {
  return (
    <Svg
      width={18}
      height={18}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M16.561 5.5c-1.321-2-2.51-3-3.514-3.5s-2.091-.85-3.228-.961a8.056 8.056 0 00-5.25 1.31 8.003 8.003 0 00-3.223 4.329 7.97 7.97 0 00.265 5.384 8.012 8.012 0 003.634 3.993 8.06 8.06 0 005.353.791 8.037 8.037 0 004.642-2.77A7.984 7.984 0 0017 10"
        stroke={color}
        strokeLinecap="round"
      />
      <Path
        d="M17 3.5V6h-2.5"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <Path
        d="M5.5 6a.5.5 0 01.5-.5h6a.5.5 0 010 1H6a.5.5 0 01-.5-.5z"
        fill={color}
        stroke={color}
      />
      <Path fill={color} d="M7 8H8V9H7z" />
      <Path fill={color} d="M9 8H10V9H9z" />
      <Path fill={color} d="M7 10H8V11H7z" />
      <Path fill={color} d="M9 10H10V11H9z" />
      <Path
        d="M5.5 6a.5.5 0 01.5-.5h6a.5.5 0 01.5.5v6a.5.5 0 01-.5.5H6a.5.5 0 01-.5-.5V6z"
        stroke={color}
      />
    </Svg>
  );
}

export default AgeRate;
