import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

interface ChevronDownProps extends SvgProps {
  pathStroke?: string;
}

function ChevronUp({
  pathStroke = '#D9F518',
  strokeWidth = 2,
  ...props
}: ChevronDownProps) {
  return (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none" {...props}>
      <Path
        d="M24 20L16 12L8 20"
        stroke={pathStroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
export default ChevronUp;
