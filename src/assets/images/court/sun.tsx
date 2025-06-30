import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path, Rect } from 'react-native-svg';

function SunIcon(props) {
  const { color = Color.aquaMarine1 } = props;
  return (
    <Svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M14.0003 2V4.13334M4.80033 13.3333H2.66699M7.26859 6.60183L5.76009 5.09333M20.7334 6.60183L22.2419 5.09333M25.3337 13.3333H23.2003M8.66709 13.3334C8.66709 10.3879 11.0549 8.0001 14.0004 8.0001C16.0084 8.0001 17.7573 9.10981 18.6671 10.7494M8.00033 29.3333C5.05481 29.3333 2.66699 26.9455 2.66699 24C2.66699 21.0545 5.05481 18.6667 8.00033 18.6667C8.61924 18.6667 9.21353 18.7721 9.76622 18.966C10.7211 16.4527 13.1522 14.6667 16.0003 14.6667C18.8485 14.6667 21.2795 16.4527 22.2344 18.966C22.7871 18.7721 23.3814 18.6667 24.0003 18.6667C26.9458 18.6667 29.3337 21.0545 29.3337 24C29.3337 26.9455 26.9458 29.3333 24.0003 29.3333C17.8133 29.3333 13.1726 29.3333 8.00033 29.3333Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default SunIcon;
