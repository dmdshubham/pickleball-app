import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path, SvgProps } from 'react-native-svg';
const CrossIcon = (props: SvgProps) => {
  const { color = Color.iris, width = 20, height = 20 } = props;
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G id="x-close">
        <Path
          id="Icon"
          d="M15 5L5 15M5 5L15 15"
          stroke={color}
          strokeWidth={1.66667}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
};
export default CrossIcon;
