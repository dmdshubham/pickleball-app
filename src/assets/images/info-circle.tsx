import * as React from 'react';
import Svg, { G, Path, Rect, ClipPath, Defs } from 'react-native-svg';

function InfoCircle(props) {
  return (
    <Svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G id="info-circle" clip-path="url(#clip0_861_9439)">
        <Path
          id="Icon"
          d="M7.99967 10.6667V8.00001M7.99967 5.33334H8.00634M14.6663 8.00001C14.6663 11.6819 11.6816 14.6667 7.99967 14.6667C4.31778 14.6667 1.33301 11.6819 1.33301 8.00001C1.33301 4.31811 4.31778 1.33334 7.99967 1.33334C11.6816 1.33334 14.6663 4.31811 14.6663 8.00001Z"
          stroke="#F7A39D"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_861_9439">
          <Rect width="16" height="16" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default InfoCircle;
