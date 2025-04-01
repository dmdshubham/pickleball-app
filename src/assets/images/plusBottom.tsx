import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function PlusBottom(props) {
  const { color = Color.chineseBlack } = props;
  return (
    <Svg
      width={29}
      height={29}
      viewBox="0 0 29 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M10.834 29V0h7.332v29h-7.332zM0 18.166v-7.332h29v7.332H0z"
        fill={color}
      />
    </Svg>
  );
}

export default PlusBottom;
