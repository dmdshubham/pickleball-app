import * as React from 'react';
import Svg, { Rect, Path, SvgProps, G, Defs, ClipPath } from 'react-native-svg';

const DrillsIcon = (props: SvgProps) => {
  return (
    <Svg width="24" height="25" viewBox="0 0 24 25" fill="none" {...props}>
      <Rect y="0.333008" width="24" height="24" rx="12" fill="#15121E" />
      <G clip-Path="url(#clip0_2552_40028)">
        <Rect
          x="4.47"
          y="7.05301"
          width="15.06"
          height="10.56"
          rx="1.2"
          stroke="white"
          stroke-width="1.44"
        />
        <Path
          d="M12 6.33301L12 18.333"
          stroke="white"
          stroke-width="1.44"
          stroke-linecap="round"
        />
        <Path
          d="M17.25 9.33301L17.25 15.333"
          stroke="white"
          stroke-width="1.44"
        />
        <Path
          d="M6.75 9.33301L6.75 15.333"
          stroke="white"
          stroke-width="1.44"
        />
        <Path d="M19.5 15.333L4.5 15.333" stroke="white" stroke-width="1.44" />
        <Path
          d="M19.5 9.33301L4.5 9.33301"
          stroke="white"
          stroke-width="1.44"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_2552_40028">
          <Rect
            width="18"
            height="18"
            fill="white"
            transform="translate(3 3.33301)"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

export default DrillsIcon;
