import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

const ArrowDownIcon = (props: SvgProps) => {
  return (
    <Svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <Path
        d="M7.29609 11.7086C7.68672 12.0992 8.32109 12.0992 8.71172 11.7086L14.7117 5.70859C15.1023 5.31797 15.1023 4.68359 14.7117 4.29297C14.3211 3.90234 13.6867 3.90234 13.2961 4.29297L8.00234 9.58672L2.70859 4.29609C2.31797 3.90547 1.68359 3.90547 1.29297 4.29609C0.902344 4.68672 0.902344 5.32109 1.29297 5.71172L7.29297 11.7117L7.29609 11.7086Z"
        fill={props?.fill ? props?.fill : '#D9F518'}
      />
    </Svg>
  );
};

export default ArrowDownIcon;
