import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';

const SmallCloseGray = props => (
  <Svg
    width="18"
    height="18"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <Path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="white"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </Svg>
);
export default SmallCloseGray;
