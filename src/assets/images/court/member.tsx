import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

function Member(props) {
  const { color = Color.white } = props;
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
        transform="matrix(-1 0 0 1 13.5 2.3999)"
        stroke={color}
        stroke-width="1.5"
      />
      <Path
        d="M6.5 12.3999L12.5 12.3999C13.6046 12.3999 14.5 13.2953 14.5 14.3999L14.5 17.3999C14.5 17.9522 14.0523 18.3999 13.5 18.3999L4.5 18.3999L4.5 14.3999C4.5 13.2953 5.39543 12.3999 6.5 12.3999Z"
        stroke={color}
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
      />
      <Path
        d="M14 16.8999C14 17.7283 13.3284 18.3999 12.5 18.3999H4.5V16.8999H14Z"
        fill="#7F7D84"
        stroke={color}
      />
    </Svg>
  );
}

export default Member;
