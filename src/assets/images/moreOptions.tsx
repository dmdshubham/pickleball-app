import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function MoreOptions(props: SvgProps) {
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <Path
        d="M12 13a1 1 0 100-2 1 1 0 000 2zM12 6a1 1 0 100-2 1 1 0 000 2zM12 20a1 1 0 100-2 1 1 0 000 2z"
        stroke={props?.color ?? '#D9F518'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default MoreOptions;
