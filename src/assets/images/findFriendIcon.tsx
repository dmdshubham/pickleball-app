import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function FindFriendIcon(props) {
  const { color = Color.chineseBlack } = props;
  return (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none" {...props}>
      <Path
        d="M13 21L7.00036 21C5.3436 21 4.00048 22.343 4.00036 23.9998L4 29L13 29C14.6569 29 16 27.6569 16 26L16 24C16 22.3431 14.6569 21 13 21Z"
        fill={color}
        stroke={color}
        strokeWidth="2"
        strokeMiterlimit="10"
        strokeLinecap="round"
      />
      <Path
        d="M15 12.0001C15 14.7615 12.7614 17.0001 10 17.0001C7.23858 17.0001 5 14.7615 5 12.0001C5 9.23864 7.23858 7.00006 10 7.00006C12.7614 7.00006 15 9.23864 15 12.0001Z"
        fill={color}
      />
      <Path
        d="M19 18L25 18C26.6569 18 28 19.3431 28 21L28 23"
        stroke={color}
        strokeWidth="2"
        strokeMiterlimit="10"
        strokeLinecap="round"
      />
      <Path
        d="M22 5C24.2091 5 26 6.79086 26 9C26 11.2091 24.2091 13 22 13C19.7909 13 18 11.2091 18 9C18 6.79086 19.7909 5 22 5Z"
        stroke={color}
        strokeWidth={'2'}
      />
      <Path d="M29 23H18V27H25C27.2091 27 29 25.2091 29 23Z" fill={color} />
    </Svg>
  );
}

export default FindFriendIcon;
