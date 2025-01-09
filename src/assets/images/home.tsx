import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';

function HomeBottomImg(props) {
  return (
    <Svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_3540_66241)">
        <Path
          d="M27.866 12.602c0 .843-.703 1.504-1.5 1.504h-1.5l.032 7.51c0 .126-.009.253-.023.38v.754c0 1.036-.84 1.875-1.875 1.875h-.75c-.052 0-.103 0-.155-.005-.065.005-.13.005-.197.005H19.25a1.875 1.875 0 01-1.875-1.875v-4.125c0-.83-.67-1.5-1.5-1.5h-3c-.83 0-1.5.67-1.5 1.5v4.125c0 1.036-.84 1.875-1.875 1.875H6.88c-.07 0-.14-.005-.211-.01-.056.005-.113.01-.169.01h-.75a1.875 1.875 0 01-1.875-1.875V17.5c0-.042 0-.09.005-.131v-3.263H2.375c-.844 0-1.5-.656-1.5-1.504 0-.422.14-.797.469-1.125L13.363 1c.328-.328.703-.375 1.03-.375.329 0 .704.094.985.328L27.35 11.477c.375.328.563.703.516 1.125z"
          fill={props?.color ?? '#FFFFFF'}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_3540_66241">
          <Path
            fill="#fff"
            transform="translate(.875 .625)"
            d="M0 0H27V24H0z"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default HomeBottomImg;
