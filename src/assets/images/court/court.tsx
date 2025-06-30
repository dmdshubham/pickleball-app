import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path, Rect } from 'react-native-svg';

function CourtIcon(props) {
  const { color = Color.white } = props;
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
        stroke={color}
        stroke-linejoin="round"
      />
      <Path
        d="M10 2.3999L10 17.3999"
        stroke={color}
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path d="M13.5 3.3999L13.5 16.3999" stroke={color} />
      <Path d="M6.5 3.3999L6.5 16.3999" stroke={color} />
      <Path d="M18.5 9.8999H14" stroke={color} />
      <Path d="M6 9.8999H2" stroke={color} />
    </Svg>
  );
}

export default CourtIcon;
