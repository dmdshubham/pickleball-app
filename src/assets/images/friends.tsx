import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function Friends(props) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={26}
      height={26}
      viewBox="0 0 26 26"
      fill="none"
      {...props}>
      <Path
        d="M16 17h6a3 3 0 013 3v2a3 3 0 01-3 3h-9v-5a3 3 0 013-3z"
        fill="#D9F518"
        stroke="#D9F518"
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Path d="M14.5 7.975a5 5 0 1010 0 5 5 0 00-10 0z" fill="#D9F518" />
      <Path
        d="M10 14H4a3 3 0 00-3 3v2"
        stroke="#D9F518"
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Path
        d="M3 5a4 4 0 108 0 4 4 0 00-8 0z"
        stroke="#D9F518"
        strokeWidth={2}
      />
      <Path d="M0 19h11v4H0v-4z" fill="#D9F518" />
    </Svg>
  );
}

export default Friends;
