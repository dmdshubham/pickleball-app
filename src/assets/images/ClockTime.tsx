import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath, SvgProps } from 'react-native-svg';

function ClockTime(props: SvgProps) {
  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      x="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_10368_5189)">
        <Path
          d="M8 4v4l2.667 1.334m4-1.333A6.667 6.667 0 111.334 8a6.667 6.667 0 0113.333 0z"
          stroke={props.color ? props.color : '#E7E7E7'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_10368_5189">
          <Path fill="#fff" d="M0 0H16V16H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default ClockTime;
