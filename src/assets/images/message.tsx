import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';

function MessageImg(props) {
  return (
    <Svg
      width={25}
      height={25}
      viewBox="0 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_3540_66249)">
        <Path
          d="M3.625.625c-1.655 0-3 1.345-3 3v13.5c0 1.655 1.345 3 3 3h4.5v3.75c0 .286.16.544.412.67a.759.759 0 00.788-.07l5.798-4.35h6.502c1.655 0 3-1.345 3-3v-13.5c0-1.655-1.345-3-3-3h-18z"
          fill="currentColor"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_3540_66249">
          <Path
            fill="#fff"
            transform="translate(.625 .625)"
            d="M0 0H24V24H0z"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default MessageImg;
