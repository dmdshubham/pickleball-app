import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function ThreeDots(props) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={21}
      height={20}
      viewBox="0 0 21 20"
      fill="none"
      {...props}>
      <Path
        d="M11.004 10a.833.833 0 10-1.667 0 .833.833 0 001.667 0zM5.17 10a.833.833 0 10-1.666 0 .833.833 0 001.667 0zM16.837 10a.833.833 0 10-1.666 0 .833.833 0 001.666 0z"
        stroke={props?.color ?? '#fff'}
        strokeWidth={1.66667}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default ThreeDots;
