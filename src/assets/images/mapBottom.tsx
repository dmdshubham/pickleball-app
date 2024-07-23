import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';

function MapBottomImg(props) {
  return (
    <Svg
      width={28}
      height={25}
      viewBox="0 0 28 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_3540_66244)">
        <Path
          d="M19.79 6.25c0 2.56-3.426 7.12-4.93 9a.882.882 0 01-1.388 0c-1.505-1.88-4.931-6.44-4.931-9A5.623 5.623 0 0114.166.625 5.623 5.623 0 0119.79 6.25zm.376 3.769c.164-.324.314-.647.45-.966l.07-.173 5.438-2.175a1.124 1.124 0 011.542 1.045v12.694c0 .46-.282.872-.708 1.045l-6.792 2.714V10.02zM7.116 7.108c.112.66.337 1.326.6 1.945.136.319.286.642.45.966v11.784L2.208 24.19a1.124 1.124 0 01-1.542-1.045V10.45c0-.46.281-.872.708-1.045L7.12 7.108h-.004zm8.915 9.08a48.91 48.91 0 002.635-3.61v11.686l-9-2.573v-9.113a48.92 48.92 0 002.634 3.61c.961 1.2 2.77 1.2 3.731 0zM14.166 7.75a1.875 1.875 0 100-3.75 1.875 1.875 0 000 3.75z"
          fill="currentColor"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_3540_66244">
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

export default MapBottomImg;
