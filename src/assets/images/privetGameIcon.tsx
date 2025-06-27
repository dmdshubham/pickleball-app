import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

interface PrivateGameIconProps extends SvgProps {
  pathFill?: string;
}

function PrivetGameIcon({
  pathFill = '#D5D7DA',
  ...props
}: PrivateGameIconProps) {
  return (
    <Svg
      width="14"
      height="17"
      viewBox="0 0 14 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M7 0.358398C9.89928 0.358398 12.2497 2.7092 12.25 5.6084V6.47168C13.2364 6.59477 13.9999 7.43536 14 8.45508V15C13.9999 16.1045 13.1045 17 12 17H2C0.895487 17 9.16822e-05 16.1045 0 15V8.45508C0.000137068 7.43536 0.763596 6.59477 1.75 6.47168V5.6084C1.75035 2.7092 4.10072 0.358398 7 0.358398ZM7 10.29C6.51675 10.29 6.125 10.6818 6.125 11.165V13.249C6.125 13.7323 6.51675 14.124 7 14.124C7.48325 14.124 7.875 13.7323 7.875 13.249V11.165C7.875 10.6818 7.48325 10.29 7 10.29ZM7 2.3584C5.20529 2.3584 3.75035 3.81377 3.75 5.6084V6.45508H10.25V5.6084C10.2497 3.81377 8.79471 2.3584 7 2.3584Z"
        fill={pathFill}
      />
    </Svg>
  );
}

export default PrivetGameIcon;
