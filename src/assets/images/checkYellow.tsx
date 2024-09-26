import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function CheckYello(props) {
  return (
    <Svg
      width={18}
      height={18}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M14.6 4.8l-7.7 7.7L3.4 9"
        stroke={props.color ?? '#D9F518'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default CheckYello;
