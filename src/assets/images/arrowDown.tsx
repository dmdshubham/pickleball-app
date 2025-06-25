import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function ArrowDown(props: SvgProps) {
  const { color = '#fff' } = props;
  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M4 6l4 4 4-4"
        stroke={color}
        strokeWidth={1.66667}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default ArrowDown;
