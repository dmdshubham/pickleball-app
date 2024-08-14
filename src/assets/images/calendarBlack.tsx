import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';

function CalendarBlack(props) {
  return (
    <Svg
      width={14}
      height={16}
      viewBox="0 0 14 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_839_118787)">
        <Path
          d="M4 0c.553 0 1 .447 1 1v1h4V1a.999.999 0 112 0v1h1.5A1.5 1.5 0 0114 3.5V5H0V3.5A1.5 1.5 0 011.5 2H3V1c0-.553.447-1 1-1zM0 6h14v8.5a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 010 14.5V6zm10.281 3.531a.75.75 0 00-1.06-1.06l-2.968 2.97-1.469-1.47a.75.75 0 00-1.06 1.06l2.001 2a.747.747 0 001.06 0l3.496-3.5z"
          fill="#2C2934"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_839_118787">
          <Path fill="#fff" d="M0 0H14V16H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default CalendarBlack;
