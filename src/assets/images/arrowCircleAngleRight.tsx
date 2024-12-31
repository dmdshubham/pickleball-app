import * as React from 'react';
import Svg, { Rect, Path, SvgProps } from 'react-native-svg';

function ArrowCircleAngleRight(props: SvgProps) {
  return (
    <Svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="15.25"
        stroke="white"
        stroke-width="1.5"
      />
      <Path
        d="M13.7773 20.4446L18.2218 16.0001L13.7773 11.5557"
        stroke="white"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
export default ArrowCircleAngleRight;
