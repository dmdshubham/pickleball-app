import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Mask, Path, G, Rect } from 'react-native-svg';

function ClubAndCourts(props) {
  const { color = Color.arcticLime } = props;
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Mask
        id="a"
        style={{
          maskType: 'alpha',
        }}
        maskUnits="userSpaceOnUse"
        x={0}
        y={1}
        width={27}
        height={23}>
        <Path d="M0 1h27v15H11v7.5H0V1z" fill="#D9D9D9" />
      </Mask>
      <G mask="url(#a)" stroke={color}>
        <Rect
          x={3}
          y={6}
          width={20}
          height={14}
          rx={1}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Path d="M17 6v14M9 6v14M23 13h-6M9 13H3" strokeWidth={1.5} />
      </G>
      <Path
        d="M15.5 26.5v-8m2.5 8v-8m2.5 8v-8m2.5 8v-8m2.5 8v-8"
        stroke={color}
        strokeWidth={0.7}
      />
      <Path
        d="M13 26.5V4m15 22.5v-9"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path d="M12.5 18.5h16" stroke={color} strokeWidth={2} />
      <Path d="M12.5 21.5h16M12.5 24h16" stroke={color} strokeWidth={0.7} />
      <Path
        d="M12 27h17"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default ClubAndCourts;
