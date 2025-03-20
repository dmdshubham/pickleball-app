import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath, Rect } from 'react-native-svg';

function TabFirstIcon(props) {
  return (
    <Svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <G clip-path="url(#clip0_8406_597462)">
        <Path
          d="M5 15.7879L16 6L27 16"
          stroke="#F6F6F6"
          stroke-width="4"
          stroke-miterlimit="10"
          stroke-linecap="round"
        />
        <Path
          d="M7 20V23C7 25.2091 8.79086 27 11 27H21C23.2091 27 25 25.2091 25 23V20"
          stroke="#F6F6F6"
          stroke-width="2"
          stroke-miterlimit="10"
          stroke-linecap="round"
        />
        <Path
          d="M26 10.5L22 6.5L22 3C22 2.44772 22.4477 2 23 2H25C25.5523 2 26 2.44772 26 3V10.5Z"
          fill="#F6F6F6"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_8406_597462">
          <Rect
            width="26"
            height="26"
            fill="white"
            transform="translate(3 3)"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default TabFirstIcon;
