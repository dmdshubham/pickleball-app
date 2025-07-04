import * as React from 'react';
import Svg, { Rect, Path, SvgProps } from 'react-native-svg';

interface ArrowCircleRightProps extends SvgProps {
  RectStroke?: string;
  pathFill?: string;
}
function ArrowCircleRight({
  RectStroke = '#D9F518',
  pathFill = '#FFFFFF',
  ...props
}: ArrowCircleRightProps) {
  return (
    <Svg width="36" height="36" viewBox="0 0 36 36" fill="none" {...props}>
      <Rect
        x="0.5"
        y="0.5"
        width="35"
        height="35"
        rx="17.5"
        stroke={RectStroke}
      />
      <Path
        d="M23.5885 18.5905C23.914 18.265 23.914 17.7363 23.5885 17.4108L19.4218 13.2441C19.0963 12.9186 18.5677 12.9186 18.2421 13.2441C17.9166 13.5697 17.9166 14.0983 18.2421 14.4238L20.9895 17.1686H13C12.539 17.1686 12.1666 17.541 12.1666 18.002C12.1666 18.4629 12.539 18.8353 13 18.8353H20.9869L18.2448 21.5801C17.9192 21.9056 17.9192 22.4342 18.2448 22.7598C18.5703 23.0853 19.0989 23.0853 19.4244 22.7598L23.5911 18.5931L23.5885 18.5905Z"
        fill={pathFill}
      />
    </Svg>
  );
}
export default ArrowCircleRight;
