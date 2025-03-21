import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';

function TabFirstIcon({ color, ...props }) {
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_8406_597684)">
        <Path
          d="M5 15.788L16 6l11 10"
          stroke={color}
          strokeWidth={4}
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
        <Path
          d="M7 20v3a4 4 0 004 4h10a4 4 0 004-4v-3"
          stroke={color}
          strokeWidth={2}
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
        <Path
          d="M26 10.5l-4-4V3a1 1 0 011-1h2a1 1 0 011 1v7.5z"
          fill={color}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_8406_597684">
          <Path fill="#fff" transform="translate(3 3)" d="M0 0H26V26H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default TabFirstIcon;
