import * as React from 'react';
import Svg, { Path, G, SvgProps } from 'react-native-svg';

function RightArrow(props: SvgProps & { size?: number }) {
  return (
    <Svg
      width={props?.size ?? '20'}
      height={props?.size ?? '20'}
      viewBox={props?.size ? `0 0 ${props?.size} ${props?.size}` : '0 0 20 20'}
      fill="none"
      x="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M8.48039 18.2929C8.08987 18.6834 8.08987 19.3166 8.48039 19.7071C8.87092 20.0976 9.50408 20.0976 9.89461 19.7071L16.8946 12.7071C17.2851 12.3166 17.2851 11.6834 16.8946 11.2929L9.89461 4.29289C9.50408 3.90237 8.87092 3.90237 8.48039 4.29289C8.08987 4.68342 8.08987 5.31658 8.48039 5.70711L14.7733 12L8.48039 18.2929Z"
        fill={props?.color ?? '#000'}
        fill-opacity="0.88"
      />
    </Svg>
  );
}

export default RightArrow;
