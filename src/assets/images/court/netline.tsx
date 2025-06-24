import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';

function Netline(props) {
  const { color = Color.white } = props;
  return (
    <Svg
      width={20}
      height={21}
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M5 15.4v-8m2.5 8v-8m2.5 8v-8m2.5 8v-8m2.5 8v-8"
        stroke={color}
        strokeWidth={0.7}
      />
      <Path d="M2.5 15.4V5.9m15 9.5V5.9" stroke={color} strokeLinecap="round" />
      <Path d="M2 7.4h16" stroke={color} strokeWidth={2} />
      <Path d="M2 10.4h16M2 12.9h16" stroke={color} strokeWidth={0.7} />
      <Path
        d="M1.5 15.9h17"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default Netline;
