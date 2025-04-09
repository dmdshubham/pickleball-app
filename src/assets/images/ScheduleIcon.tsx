import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function ScheduleIcon(props: SvgProps) {
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width={22}
      height={21}
      viewBox="0 0 22 21"
      fill="none"
      {...props}>
      <Path
        d="M17.4 16.4v0a3.2 3.2 0 01-3.2 3.2h-2.4M5.4 4.4v0a3.2 3.2 0 013.2-3.2H11"
        stroke="#D9F518"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M19.6 3.6a2.2 2.2 0 11-4.4 0 2.2 2.2 0 014.4 0z"
        fill="#D9F518"
        stroke="#D9F518"
        strokeWidth={2}
      />
      <Path
        d="M18.6 9.2h-2.4a2 2 0 00-2 2v2h5.4a1 1 0 001-1v-1a2 2 0 00-2-2z"
        fill="#D9F518"
        stroke="#D9F518"
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
      <Path
        d="M6.8 10a2.2 2.2 0 11-4.4 0 2.2 2.2 0 014.4 0z"
        fill="#D9F518"
        stroke="#D9F518"
        strokeWidth={2}
      />
      <Path
        d="M5.8 15.6H3.4a2 2 0 00-2 2v2h5.4a1 1 0 001-1v-1a2 2 0 00-2-2z"
        fill="#D9F518"
        stroke="#D9F518"
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default ScheduleIcon;
