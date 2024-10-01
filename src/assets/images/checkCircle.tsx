import * as React from 'react';
import Svg, { Rect, Path, SvgProps } from 'react-native-svg';

const CheckCircle = (props: SvgProps) => {
  return (
    <Svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}>
      <Rect x="0.5" y="0.5" width="15" height="15" rx="7.5" fill="#D9F518" />
      <Rect x="0.5" y="0.5" width="15" height="15" rx="7.5" stroke="#D9F518" />
      <Path
        d="M11.3337 5.5L6.75033 10.0833L4.66699 8"
        stroke="#15121E"
        stroke-width="1.66667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
};
export default CheckCircle;
