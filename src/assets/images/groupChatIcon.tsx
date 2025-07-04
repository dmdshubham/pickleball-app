import * as React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

function GroupChatIcon(props) {
  return (
    <Svg
      width="32"
      height="33"
      viewBox="0 0 32 33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M27 22.6226L27 23.6226L29 23.6226L29 22.6226L27 22.6226ZM24 19.6226L25 19.6226L25 17.6226L24 17.6226L24 19.6226ZM27 21.6226L27 22.6226L29 22.6226L29 21.6226L27 21.6226ZM25 19.6226C26.1046 19.6226 27 20.518 27 21.6226L29 21.6226C29 19.4134 27.2091 17.6226 25 17.6226L25 19.6226Z"
        fill="currentColor"
      />
      <Path
        d="M7 18.6226V18.6226C5.34315 18.6226 4 19.9657 4 21.6226L4 22.6226"
        stroke="currentColor"
        stroke-width="2"
        stroke-miterlimit="10"
        stroke-linecap="square"
      />
      <Circle cx="16" cy="9.62256" r="4" fill="currentColor" />
      <Circle
        cx="24.5"
        cy="13.1226"
        r="2.5"
        stroke="currentColor"
        stroke-width="2"
      />
      <Circle
        cx="7.5"
        cy="13.1226"
        r="2.5"
        stroke="currentColor"
        stroke-width="2"
      />
      <Path
        d="M21 25.6226L21 19.6226C21 17.9657 19.6569 16.6226 18 16.6226L14 16.6226C12.3431 16.6226 11 17.9657 11 19.6226L11 25.6226"
        stroke="currentColor"
        stroke-width="2"
        stroke-miterlimit="10"
        stroke-linecap="round"
      />
      <Path
        d="M3 23.6226H29V24.6226C29 26.2794 27.6569 27.6226 26 27.6226H6C4.34315 27.6226 3 26.2794 3 24.6226V23.6226Z"
        fill="currentColor"
      />
    </Svg>
  );
}

export default GroupChatIcon;
