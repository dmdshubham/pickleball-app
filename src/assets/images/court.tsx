import * as React from 'react';
import Svg, { G, Rect, Path } from 'react-native-svg';

function Court(props) {
  return (
    <Svg
      width={16}
      height={14}
      viewBox="0 0 16 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G stroke="#2C2934" strokeWidth={1.25}>
        <Rect
          x={0.986084}
          y={2.06934}
          width={14.0278}
          height={9.86111}
          rx={1.04167}
          strokeLinejoin="round"
        />
        <Path d="M8 1.444v11.111" strokeLinecap="round" />
        <Path d="M12.861 4.222v5.555M3.139 4.222v5.555M14.944 9.777H1.056M14.944 4.222H1.056" />
      </G>
    </Svg>
  );
}

export default Court;
