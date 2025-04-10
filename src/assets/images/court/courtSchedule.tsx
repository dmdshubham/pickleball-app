import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path, Rect, SvgProps } from 'react-native-svg';

interface IconProps extends SvgProps {
  height?: number;
  width?: number;
  color?: string;
}
const CourtSchedule: React.FC<IconProps> = ({
  color = Color.greyDark,
  ...props
}) => (
  <Svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Path
      d="M2.03608 6.53333C2.26024 5.09811 3.50188 4 5 4H19C20.4981 4 21.7398 5.09811 21.9639 6.53333H2.03608Z"
      fill={color}
      stroke={color}
      stroke-width="2"
    />
    <Rect
      x="5"
      y="13"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="9.10547"
      y="13.0669"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="9"
      y="10"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="13"
      y="10"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="13"
      y="13"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="13"
      y="16"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="17"
      y="10"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="17"
      y="13"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="5"
      y="16"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="9"
      y="16"
      width="2.31579"
      height="2.26667"
      rx="1.13333"
      fill={color}
    />
    <Rect
      x="2"
      y="4"
      width="20"
      height="17"
      rx="3"
      stroke={color}
      strokeWidth="2"
    />
  </Svg>
);

export default CourtSchedule;
