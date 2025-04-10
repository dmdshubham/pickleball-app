import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path, Rect, SvgProps } from 'react-native-svg';

interface IconProps extends SvgProps {
  height?: number;
  width?: number;
  color?: string;
}
const CourtDetail: React.FC<IconProps> = ({
  color = Color.greyDark,
  ...props
}) => (
  <Svg
    width="25"
    height="24"
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Rect
      x="2.41699"
      y="4.75"
      width="20.5"
      height="14.5"
      rx="1.25"
      stroke={color}
      strokeWidth="1.5"
      stroke-linejoin="round"
    />
    <Path
      d="M12.667 4L12.667 20"
      stroke={color}
      strokeWidth="1.5"
      stroke-linecap="round"
    />
    <Path d="M16.667 5L16.667 19" stroke={color} strokeWidth="1.5" />
    <Path d="M8.66699 5L8.66699 19" stroke={color} strokeWidth="1.5" />
    <Path d="M22.667 12H16.667" stroke={color} strokeWidth="1.5" />
    <Path d="M8.66699 12L2.66699 12" stroke={color} strokeWidth="1.5" />
  </Svg>
);

export default CourtDetail;
