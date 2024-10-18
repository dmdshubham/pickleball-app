import * as React from 'react';
import Svg, { Rect, Path, SvgProps } from 'react-native-svg';

interface ChevronDownProps extends SvgProps {
  pathStroke?: string;
}

function ChevronDown({ pathStroke = '#D9F518', ...props }: ChevronDownProps) {
  return (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none" {...props}>
      <Path
        d="M8 12L16 20L24 12"
        stroke={pathStroke}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}
export default ChevronDown;
