import * as React from 'react';
import Svg, { Rect, Path, SvgProps, RectProps } from 'react-native-svg';

interface CheckCircleProps extends SvgProps {
  rectFill?: string;
  pathStroke?: string;
}

const CheckCircle = ({
  rectFill = '#D9F518',
  pathStroke = '#15121E',
  ...props
}: CheckCircleProps) => {
  return (
    <Svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <Rect x="0.5" y="0.5" width="15" height="15" rx="7.5" fill={rectFill} />
      <Rect
        x="0.5"
        y="0.5"
        width="15"
        height="15"
        rx="7.5"
        stroke={rectFill}
      />
      <Path
        d="M11.3337 5.5L6.75033 10.0833L4.66699 8"
        stroke={pathStroke}
        stroke-width="1.66667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
};
export default CheckCircle;
