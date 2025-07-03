import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function ArrowRight(props: SvgProps) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      x="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M15.589 10.59a.835.835 0 000-1.18l-4.167-4.166a.835.835 0 00-1.18 1.18l2.748 2.745H5a.832.832 0 100 1.666h7.987l-2.742 2.745a.835.835 0 001.18 1.18l4.166-4.167-.002-.002z"
        fill={props?.fill ? props.fill : '#fff'}
      />
    </Svg>
  );
}

export default ArrowRight;
