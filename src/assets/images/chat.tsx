import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function Chat(props: SvgProps) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      x="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M5.506 4.317c-1.103 0-2 .897-2 2v9c0 1.103.897 2 2 2h3v2.5a.498.498 0 00.8.4l3.866-2.9h4.334c1.103 0 2-.897 2-2v-9c0-1.103-.897-2-2-2h-12z"
        fill={props?.color ? props?.color : '#D9F518'}
      />
    </Svg>
  );
}

export default Chat;
