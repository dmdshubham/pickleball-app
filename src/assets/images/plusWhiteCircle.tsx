import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

export const PlusWhiteCircle = props => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      fill="none"
      viewBox="0 0 28 28"
      {...props}>
      <Rect width="28" height="28" fill="#fff" rx="14"></Rect>
      <Path
        stroke="#5925DC"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M14 8.75v10.5M8.75 14h10.5"></Path>
    </Svg>
  );
};
