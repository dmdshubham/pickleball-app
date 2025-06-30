import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function Games(props) {
  const { color = Color.arcticLime } = props;

  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={27}
      height={26}
      viewBox="0 0 27 26"
      fill="none"
      {...props}>
      <Circle
        cx={21.6369}
        cy={3.18182}
        r={2.43182}
        stroke={color}
        strokeWidth={1.5}
      />
      <Path
        d="M13.955 8h9.5a2 2 0 012 2v2a2 2 0 01-2 2h-6v-4a2 2 0 00-2-2h-1.5z"
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1a1 1 0 011-1h2.454a1 1 0 011 1v2.995a1 1 0 01-.35.759l-1.172 1.005a1 1 0 00-.35.76v.724c0 .063.025.123.069.167a.238.238 0 01-.17.404h-.489a.23.23 0 01-.164-.392.23.23 0 00.066-.161v-.722a1 1 0 00-.349-.76L12.35 4.754a1 1 0 01-.35-.76V1z"
        fill={color}
      />
      <Circle
        cx={3.18182}
        cy={3.18182}
        r={2.43182}
        transform="matrix(-1 0 0 1 8 11)"
        fill={color}
        stroke={color}
        strokeWidth={1.5}
      />
      <Path
        d="M1 25v-4a2 2 0 012-2h8a2 2 0 00-2 2v2a2 2 0 01-2 2H1z"
        fill={color}
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.456 12a1 1 0 00-1-1H11a1 1 0 00-1 1v2.995a1 1 0 00.35.759l1.172 1.005a1 1 0 01.35.76v.724a.237.237 0 01-.069.167.238.238 0 00.17.404h.489a.23.23 0 00.164-.392.23.23 0 01-.066-.161v-.722a1 1 0 01.349-.76l1.196-1.025a1 1 0 00.35-.76V12z"
        fill={color}
      />
    </Svg>
  );
}

export default Games;
