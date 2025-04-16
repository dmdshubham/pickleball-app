import * as React from 'react';
import Svg, { G, Rect, Defs, ClipPath, Path } from 'react-native-svg';

function RestingIcon(props) {
  return (
    <Svg
      width={14}
      height={14}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_13924_25291)" fill="#fff">
        <Rect x={4} y={3.5} width={2} height={7.5} rx={1} />
        <Rect x={8} y={3.5} width={2} height={7.5} rx={1} />
      </G>
      <Defs>
        <ClipPath id="clip0_13924_25291">
          <Path
            fill="#fff"
            transform="translate(.5 .5)"
            d="M0 0H13.5V13.5H0z"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default RestingIcon;
