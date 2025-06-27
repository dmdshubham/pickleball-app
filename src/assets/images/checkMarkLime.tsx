import * as React from 'react';
import Svg, { Path, G, SvgProps } from 'react-native-svg';

interface CheckmarkLineProps extends SvgProps {
  strokColor: string;
}

const CheckMarkLime = ({ strokColor, ...props }: CheckmarkLineProps) => {
  return (
    <Svg width="16" height="11" viewBox="0 0 16 11" fill="none" {...props}>
      <G id="Vector">
        <Path
          id="Vector-17"
          d="M1 5.5L5.667 10L15 1"
          stroke={strokColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
    </Svg>
  );
};

export default CheckMarkLime;
