import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function TimeUpdateNotiIcon(props) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <Path
        d="M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0zM6.998 7.839l2.796 6.704h8.404v-3.344h-6.2l-1.942-4.656-3.058 1.296z"
        fill="#181D27"
      />
    </Svg>
  );
}

export default TimeUpdateNotiIcon;
