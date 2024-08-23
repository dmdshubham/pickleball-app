import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function Surfaces(props) {
  return (
    <Svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M1.71484 12.4282L12.3211 5L22.9338 12.4282L12.3211 19.85L1.71484 12.4282Z"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M20 6L13.6279 10.6315C12.9525 11.1228 12.0521 11.1228 11.3721 10.6315L5 6"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M12.3223 14.209V15.4633"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M9.79406 14.001L9.30664 15.1513"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M15.3429 15.1513L14.8555 14.001"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Path
        d="M18 5.5L20 6V8"
        stroke="#D9F518"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}

export default Surfaces;
