import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function PluCircleIcon(props) {
  return (
    <Svg
      width={props?.width ?? 48}
      height={props?.height ?? 48}
      viewBox="0 0 48 48"
      fill="none"
      {...props}
      xmlns="http://www.w3.org/2000/svg">
      <Circle
        cx="24"
        cy="24"
        r="22.8"
        fill={props?.color ?? "black"}
        stroke="#D9F518"
        stroke-width="2.5"
      />
      <Path
        d="M21.3453 34.5V12H26.6547V34.5H21.3453ZM13.5 26.0943V20.4057H34.5V26.0943H13.5Z"
        fill="white"
      />
    </Svg>
  );
}

export default PluCircleIcon;
