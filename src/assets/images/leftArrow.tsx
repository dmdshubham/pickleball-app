import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function LeftArrow(props: SvgProps) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      x="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M4.41 10.59a.835.835 0 010-1.18l4.167-4.166a.835.835 0 011.18 1.18L7.01 9.169H15a.832.832 0 110 1.666H7.011l2.742 2.745a.835.835 0 01-1.18 1.18l-4.166-4.167.003-.002z"
        fill={props?.fill ? props.fill : '#fff'}
      />
    </Svg>
  );
}

export default LeftArrow;
