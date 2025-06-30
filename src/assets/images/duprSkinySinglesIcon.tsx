import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function DuprSkinySinglesIcon(props: SvgProps) {
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      {...props}>
      <Path
        d="M1.75 11.6667C3.11254 10.2215 4.96243 9.33333 7 9.33333C9.03757 9.33333 10.8875 10.2215 12.25 11.6667M9.625 4.375C9.625 5.82475 8.44975 7 7 7C5.55025 7 4.375 5.82475 4.375 4.375C4.375 2.92525 5.55025 1.75 7 1.75C8.44975 1.75 9.625 2.92525 9.625 4.375Z"
        stroke={props?.color ?? '#D9F518'}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}

export default DuprSkinySinglesIcon;
