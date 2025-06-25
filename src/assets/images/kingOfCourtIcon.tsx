import { Spacing } from '@constants/common';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function KingOfCourtIcon(props) {
  const size = props?.size ?? Spacing.xLarge3;
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.825 9.699c.459-.234.774-.717.774-1.275C17.6 7.638 16.972 7 16.2 7c-.773 0-1.4.638-1.4 1.424 0 .559.316 1.042.776 1.275-.085.068-.16.151-.222.25l-2.254 3.591a1 1 0 01-1.078.442l-4.322-1.026c.065-.164.101-.344.101-.532C7.8 11.638 7.173 11 6.4 11c-.773 0-1.4.638-1.4 1.424 0 .783.62 1.419 1.39 1.425-.005.063-.002.13.007.196l.885 6.49a1 1 0 00.99.865h15.886a1 1 0 00.991-.869l.86-6.491c.011-.085.012-.167.003-.247.123.036.253.056.388.056.773 0 1.4-.638 1.4-1.425 0-.786-.627-1.424-1.4-1.424-.773 0-1.4.638-1.4 1.424 0 .17.03.334.083.486a1.005 1.005 0 00-.296.025l-4.409 1.046a1 1 0 01-1.078-.44l-2.253-3.592a1.003 1.003 0 00-.222-.25zm-3.726 3.841l1.694 1.064 1.407-2.242 1.406 2.241a3 3 0 003.234 1.324l2.996-.71-.554 4.183H9.146l-.57-4.18 2.983.707a3 3 0 003.234-1.323l-1.694-1.064z"
        fill="currentColor"
      />
      <Path
        d="M7 21a1 1 0 011-1h16a1 1 0 011 1v3H7v-3z"
        stroke="currentColor"
        strokeWidth={2}
      />
    </Svg>
  );
}

export default KingOfCourtIcon;
