import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

function PlusYellowRoundIcon(props) {
  return (
    <Svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Rect width="32" height="32" rx="16" fill="#D9F518" />
      <Path
        d="M16 11.3333V20.6666M11.3333 16H20.6667"
        stroke="#15121E"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}

export default PlusYellowRoundIcon;
