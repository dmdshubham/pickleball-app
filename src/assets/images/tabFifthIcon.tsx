import * as React from 'react';
import Svg, { G, Path, Defs, Circle } from 'react-native-svg';

function TabFifthIcon(props) {
  return (
    <Svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Path
        d="M27 25L27 26L29 26L29 25L27 25ZM24 22L25 22L25 20L24 20L24 22ZM27 24L27 25L29 25L29 24L27 24ZM25 22C26.1046 22 27 22.8954 27 24L29 24C29 21.7909 27.2091 20 25 20L25 22Z"
        fill="#F6F6F6"
      />
      <Path
        d="M7 21V21C5.34315 21 4 22.3431 4 24L4 25"
        stroke="#F6F6F6"
        stroke-width="2"
        stroke-miterlimit="10"
        stroke-linecap="square"
      />
      <Circle cx="16" cy="12" r="4" fill="#F6F6F6" />
      <Circle cx="24.5" cy="15.5" r="2.5" stroke="#F6F6F6" stroke-width="2" />
      <Circle cx="7.5" cy="15.5" r="2.5" stroke="#F6F6F6" stroke-width="2" />
      <Path
        d="M21 28L21 22C21 20.3431 19.6569 19 18 19L14 19C12.3431 19 11 20.3431 11 22L11 28"
        stroke="#F6F6F6"
        stroke-width="2"
        stroke-miterlimit="10"
        stroke-linecap="round"
      />
      <Path
        d="M3 26H29V27C29 28.6569 27.6569 30 26 30H6C4.34315 30 3 28.6569 3 27V26Z"
        fill="#F6F6F6"
      />
    </Svg>
  );
}

export default TabFifthIcon;
