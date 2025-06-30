import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

const ArrowUpIcon = (props: SvgProps) => {
  return (
    <Svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <Path
        d="M7.29609 4.29141C7.68672 3.90078 8.32109 3.90078 8.71172 4.29141L14.7117 10.2914C15.1023 10.682 15.1023 11.3164 14.7117 11.707C14.3211 12.0977 13.6867 12.0977 13.2961 11.707L8.00234 6.41328L2.70859 11.7039C2.31797 12.0945 1.68359 12.0945 1.29297 11.7039C0.902344 11.3133 0.902344 10.6789 1.29297 10.2883L7.29297 4.28828L7.29609 4.29141Z"
        fill={props?.fill ? props?.fill : '#D9F518'}
      />
    </Svg>
  );
};

export default ArrowUpIcon;
