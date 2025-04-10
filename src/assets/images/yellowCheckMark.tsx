import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

function YellowCheckMark(props) {
  return (
    <Svg
      width="14"
      height="15"
      viewBox="0 0 14 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Rect y="0.5" width="14" height="14" rx="7" fill="#D9F518" />
      <Path
        d="M10.3346 5L5.7513 9.58333L3.66797 7.5"
        stroke="black"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}

export default YellowCheckMark;
