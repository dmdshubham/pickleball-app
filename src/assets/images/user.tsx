import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';

function User(props) {
  return (
    <Svg
      width={14}
      height={16}
      viewBox="0 0 14 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_839_118785)">
        <Path
          d="M7 8a4 4 0 100-8 4 4 0 000 8zM5.572 9.5A5.57 5.57 0 000 15.072c0 .512.416.928.928.928h12.144a.928.928 0 00.928-.928A5.57 5.57 0 008.428 9.5H5.572z"
          fill="#2C2934"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_839_118785">
          <Path fill="#fff" d="M0 0H14V16H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default User;
