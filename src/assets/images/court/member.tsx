import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

function Member(props) {
  const { color = Color.white} = props;
  return (
    <Svg
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Circle
        cx="4"
        cy="4"
        r="3.25"
        transform="matrix(-1 0 0 1 14 2.3999)"
        stroke={color}
        stroke-width="1.5"
      />
      <Path
        d="M7 12.3999L13 12.3999C14.1046 12.3999 15 13.2953 15 14.3999L15 16.3999C15 16.9522 14.5523 17.3999 14 17.3999L5 17.3999L5 14.3999C5 13.2953 5.89543 12.3999 7 12.3999Z"
        stroke={color}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
      />
    </Svg>
  );
}

export default Member;
