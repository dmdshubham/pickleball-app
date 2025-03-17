import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';

function Netline(props) {
  return (
    <Svg
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Path
        d="M5 15.3999L5 7.3999M7.5 15.3999L7.5 7.3999M10 15.3999L10 7.3999M12.5 15.3999L12.5 7.3999M15 15.3999L15 7.3999"
        stroke="#7F7D84"
        stroke-width="0.7"
      />
      <Path
        d="M2.5 15.3999V5.8999M17.5 15.3999V5.8999"
        stroke="#7F7D84"
        stroke-linecap="round"
      />
      <Path d="M2 7.3999H18" stroke="#7F7D84" stroke-width="2" />
      <Path d="M2 10.3999H18" stroke="#7F7D84" stroke-width="0.7" />
      <Path d="M2 12.8999H18" stroke="#7F7D84" stroke-width="0.7" />
      <Path
        d="M1.5 15.8999H18.5"
        stroke="#7F7D84"
        stroke-width="2"
        stroke-linecap="round"
      />
    </Svg>
  );
}

export default Netline;
