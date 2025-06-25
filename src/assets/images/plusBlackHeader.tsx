import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function PlusBlackHeader(props: SvgProps) {
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      {...props}>
      <Path
        d="M7.999 3.333v9.334M3.332 8h9.333"
        stroke={props?.stroke}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default PlusBlackHeader;
