import * as React from 'react';
import Svg, { Path, G, Defs, ClipPath, SvgProps } from 'react-native-svg';

function LoaderIcon(props: SvgProps) {
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width={46}
      height={46}
      viewBox="0 0 46 46"
      fill="none"
      {...props}>
      <G clipPath="url(#clip0_10388_204159)">
        <Path
          d="M27.207 4.458a4.208 4.208 0 10-8.416 0 4.208 4.208 0 008.416 0zm0 36.473a4.208 4.208 0 10-8.416 0 4.208 4.208 0 008.416 0zM4.764 26.903a4.208 4.208 0 100-8.417 4.208 4.208 0 000 8.417zm40.68-4.209a4.208 4.208 0 10-8.416 0 4.208 4.208 0 008.417 0zm-32.36 15.87a4.21 4.21 0 10-5.952-5.953 4.21 4.21 0 005.952 5.952zm0-25.794a4.206 4.206 0 00-1.307-6.966A4.208 4.208 0 007.13 6.826a4.21 4.21 0 005.953 5.953v-.01zm19.832 25.793a4.21 4.21 0 105.953-5.953 4.21 4.21 0 00-5.953 5.953z"
          fill="#D9F518"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_10388_204159">
          <Path
            fill="#fff"
            transform="translate(.555 .25)"
            d="M0 0H44.8889V44.8889H0z"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default LoaderIcon;
