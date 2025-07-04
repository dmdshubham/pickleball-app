import * as React from 'react';
import Svg, { Path, G, SvgProps, Rect } from 'react-native-svg';

function ClubsChatIcon(props: SvgProps & { size?: number }) {
  return (
    <Svg
      width="28"
      height="29"
      viewBox="0 0 28 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Rect
        x="1.91663"
        y="6.03922"
        width="24.1667"
        height="17.1667"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.5"
        stroke-linejoin="round"
      />
      <Path
        d="M14 5.28922L14 23.9559"
        stroke="currentColor"
        strokeWidth="1.5"
        stroke-linecap="round"
      />
      <Path
        d="M18.6666 6.45587L18.6666 22.7892"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <Path
        d="M9.33325 6.45587L9.33325 22.7892"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <Path
        d="M25.6666 14.6226H18.6666"
        stroke="currentColor"
        stroke-width="1.5"
      />
      <Path
        d="M9.33325 14.6226L2.33325 14.6226"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </Svg>
  );
}

export default ClubsChatIcon;
