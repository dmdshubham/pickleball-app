import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
const BlueInfoIcon = props => (
  <Svg width="21" height="20" viewBox="0 0 24 24" fill="none" {...props}>
    <Circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" />
    <Path
      d="M12 16v-4"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12 8h.01"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default BlueInfoIcon;
