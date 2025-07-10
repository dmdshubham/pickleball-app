import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function MessageIcon(props: SvgProps) {
  return (
    <Svg
      width={18}
      height={18}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.984 14.186a4 4 0 004-4v-5.83a4 4 0 00-4-4H4.016a4 4 0 00-4 4v5.83a4 4 0 003.935 4v3.457l3.385-3.457h6.648z"
        fill={props?.color ?? '#fff'}
      />
    </Svg>
  );
}

export default MessageIcon;
