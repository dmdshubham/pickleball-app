import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function ScanQRIcon(props: SvgProps) {
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width={24}
      height={25}
      viewBox="0 0 24 25"
      fill="none"
      {...props}>
      <Path
        d="M8 3.5h-.2c-1.68 0-2.52 0-3.162.327a3 3 0 00-1.311 1.311C3 5.78 3 6.62 3 8.3v.2m5 13h-.2c-1.68 0-2.52 0-3.162-.327a3 3 0 01-1.311-1.311C3 19.22 3 18.38 3 16.7v-.2m18-8v-.2c0-1.68 0-2.52-.327-3.162a3 3 0 00-1.311-1.311C18.72 3.5 17.88 3.5 16.2 3.5H16m5 13v.2c0 1.68 0 2.52-.327 3.162a3 3 0 01-1.311 1.311c-.642.327-1.482.327-3.162.327H16m-13-9h.01m4.49 0h.01m8.99 0h.01m-4.51 0h.01m8.99 0h.01"
        stroke={props.color ?? '#D9F518'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default ScanQRIcon;
