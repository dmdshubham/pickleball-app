import { Spacing } from '@constants/common';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function DuprRatingIcon(props) {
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
        d="M14 8a1 1 0 011-1h1.2a1 1 0 011 1v12.6H14V8zM10 13.828a1 1 0 011-1h1.2a1 1 0 011 1V20.6H10v-6.772zM6 10.914a1 1 0 011-1h1.2a1 1 0 011 1V20.6H6v-9.686z"
        fill="currentColor"
      />
      <Path stroke="currentColor" strokeWidth={2} d="M7 21H27V25H7z" />
      <Path
        d="M21 10.6a2.6 2.6 0 105.2 0 2.6 2.6 0 00-5.2 0z"
        stroke="currentColor"
        strokeWidth={2}
      />
      <Path
        d="M22 16.257h3.2a2 2 0 012 2v2.114H20v-2.114a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth={2}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default DuprRatingIcon;
