import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function RightChevron(props) {
  const color = props?.color ?? Color.black;
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M14.636 9.12a1.252 1.252 0 010 1.77l-7.5 7.5a1.252 1.252 0 01-1.77-1.77l6.617-6.617L5.37 3.386a1.252 1.252 0 011.77-1.77l7.5 7.5-.004.004z"
        fill={color}
      />
    </Svg>
  );
}

export default RightChevron;
