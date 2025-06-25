import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function LookingToPlaIcony(props) {
  const { color = Color.arcticLime } = props;
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={23}
      height={23}
      viewBox="0 0 23 23"
      fill="none"
      {...props}>
      <Circle
        cx={5}
        cy={5}
        r={4}
        transform="matrix(-1 0 0 1 12 0)"
        stroke={color}
        strokeWidth={2}
      />
      <Path
        d="M4 13h9v6a3 3 0 01-3 3H1v-6a3 3 0 013-3z"
        stroke={color}
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Path d="M1 19h12a3 3 0 01-3 3H1v-3z" fill={color} />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M23 2a2 2 0 00-2-2h-3a2 2 0 00-2 2v4.08a2 2 0 00.698 1.519l1.546 1.324a2 2 0 01.698 1.519v.94a.373.373 0 01-.107.262.373.373 0 00.266.635h.768c.321 0 .483-.387.258-.615a.362.362 0 01-.104-.254v-.939a2 2 0 01.699-1.518l1.58-1.354A2 2 0 0023 6.08V2z"
        fill={color}
      />
      <Path d="M11 12h9.5a1 1 0 110 2h-6.808L11 12z" fill={color} />
    </Svg>
  );
}

export default LookingToPlaIcony;
