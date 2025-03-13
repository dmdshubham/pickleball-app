import * as React from 'react';
import Svg, { G, Path, Rect } from 'react-native-svg';

function CourtIcon(props) {
  return (
    <Svg
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Rect
        x="1.5"
        y="3.8999"
        width="17"
        height="12"
        rx="1.5"
        stroke="#7F7D84"
        stroke-linejoin="round"
      />
      <Path
        d="M10 2.3999L10 17.3999"
        stroke="#7F7D84"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path d="M13.5 3.3999L13.5 16.3999" stroke="#7F7D84" />
      <Path d="M6.5 3.3999L6.5 16.3999" stroke="#7F7D84" />
      <Path d="M18.5 9.8999H14" stroke="#7F7D84" />
      <Path d="M6 9.8999H2" stroke="#7F7D84" />
    </Svg>
  );
}

export default CourtIcon;
