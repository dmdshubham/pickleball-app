import * as React from 'react';
import Svg, { G, Rect, Path } from 'react-native-svg';

function UserXIcon(props) {
  return (
    <Svg
      width={16}
      height={15}
      viewBox="0 0 16 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G stroke={props?.color ?? '#15121E'} strokeWidth={1.44}>
        <Rect x={1.845} y={3.22} width={12.31} height={8.56} rx={1.2} />
        <Path d="M8 2.5v10" strokeLinecap="round" />
        <Path d="M10.5 3.125v8.75M5.5 3.125v8.75M14.25 7.5H10.5M5.5 7.5H1.75" />
      </G>
    </Svg>
  );
}

export default UserXIcon;
