import * as React from 'react';
import Svg, { Path, SvgProps, G, Defs, ClipPath } from 'react-native-svg';

function ChatIcon(props: SvgProps) {
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width={25}
      height={24}
      viewBox="0 0 25 24"
      fill="none"
      {...props}>
      <G clipPath="url(#clip0_8476_9366)">
        <Path
          d="M3.625 0c-1.655 0-3 1.345-3 3v13.5c0 1.655 1.345 3 3 3h4.5v3.75c0 .286.16.544.412.67a.759.759 0 00.788-.07l5.798-4.35h6.502c1.655 0 3-1.345 3-3V3c0-1.655-1.345-3-3-3h-18z"
          fill={props?.color ?? '#D9F518'}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_8476_9366">
          <Path fill="#fff" transform="translate(.625)" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default ChatIcon;
