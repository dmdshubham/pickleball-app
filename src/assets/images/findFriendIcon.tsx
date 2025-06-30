import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function FindFriendIcon(props) {
  const { color = Color.chineseBlack } = props;
  return (
    <Svg
      width={26}
      height={26}
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M10 17H4a3 3 0 00-3 3v5h9a3 3 0 003-3v-2a3 3 0 00-3-3z"
        fill={color}
        stroke={color}
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Path d="M12 8A5 5 0 112 8a5 5 0 0110 0z" fill={color} />
      <Path
        d="M16 14h6a3 3 0 013 3v2"
        stroke={color}
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Path d="M19 1a4 4 0 110 8 4 4 0 010-8z" stroke={color} strokeWidth={2} />
      <Path d="M26 19H15v4h7a4 4 0 004-4z" fill={color} />
    </Svg>
  );
}

export default FindFriendIcon;
