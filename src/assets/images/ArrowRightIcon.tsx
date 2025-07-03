import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function ArrowRightIcon(props) {
  return (
    <Svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Path
        d="M5 12H19M19 12L12 5M19 12L12 19"
        stroke={props?.color ?? "#D9F518"}
        strokeWidth="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}

export default ArrowRightIcon;
