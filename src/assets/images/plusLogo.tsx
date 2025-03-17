import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function plusLogo(props) {
  return (
    <Svg
      width={props?.width ?? 50}
      height={props?.height ?? 50}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M10.543 3.801h5.076l-.781 6.247h5.466l-.781 4.685h-5.076l-.78 5.856H8.2l.78-5.856H3.907l.781-5.076h5.075l.781-5.856z"
        fill="#fff"
        stroke="#fff"
        strokeWidth={6.24658}
        strokeLinejoin="round"
      />
      <Path
        d="M10.543 3.801h5.076l-.781 6.247h5.466l-.781 4.685h-5.076l-.78 5.856H8.2l.78-5.856H3.907l.781-5.076h5.075l.781-5.856z"
        fill="#15121E"
        stroke="#15121E"
        strokeWidth={3.12329}
        strokeLinejoin="round"
      />
      <Path
        d="M11.227 3.801h3.507a.78.78 0 01.775.878l-.562 4.491a.78.78 0 00.775.878h3.66a.78.78 0 01.77.909l-.52 3.123a.78.78 0 01-.77.653H15.13a.78.78 0 00-.774.677l-.6 4.501a.78.78 0 01-.774.678h-3.89a.78.78 0 01-.774-.884l.545-4.088a.78.78 0 00-.774-.884H4.816a.78.78 0 01-.771-.9l.54-3.514a.78.78 0 01.772-.662h3.722a.78.78 0 00.774-.677l.6-4.501a.78.78 0 01.774-.678z"
        fill="#D9F518"
      />
    </Svg>
  );
}

export default plusLogo;
