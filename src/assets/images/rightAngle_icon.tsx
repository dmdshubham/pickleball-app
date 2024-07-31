import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';

function RightAngleIcon(props) {
  return (
    <Svg
      width="12"
      height="13"
      viewBox="0 0 12 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G id="icon-chevron-right">
        <Path
          id="Primary"
          d="M8.78145 5.97207C9.07441 6.26504 9.07441 6.74082 8.78145 7.03379L4.28145 11.5338C3.98848 11.8268 3.5127 11.8268 3.21973 11.5338C2.92676 11.2408 2.92676 10.765 3.21973 10.4721L7.19004 6.50176L3.22207 2.53145C2.9291 2.23848 2.9291 1.7627 3.22207 1.46973C3.51504 1.17676 3.99082 1.17676 4.28379 1.46973L8.78379 5.96973L8.78145 5.97207Z"
          fill="black"
        />
      </G>
    </Svg>
  );
}

export default RightAngleIcon;
