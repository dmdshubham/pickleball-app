import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function Nets(props) {
  return (
    <Svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M2 6V18"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path
        d="M6 6V14"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path
        d="M10 6V14"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path
        d="M14 6V14"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path
        d="M18 6V14"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path
        d="M22 6V18"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path
        d="M22 14L2 14"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path
        d="M22 10L2 10"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <Path
        d="M22 6L2 6"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </Svg>
  );
}

export default Nets;
