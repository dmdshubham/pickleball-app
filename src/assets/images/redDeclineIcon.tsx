import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

function RedDeclineIcon(props) {
  return (
    <Svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Rect width="14" height="14" rx="7" fill="#D92D20" />
      <Path
        d="M9.08464 4.91602L4.91797 9.08268M4.91797 4.91602L9.08464 9.08268"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}

export default RedDeclineIcon;
