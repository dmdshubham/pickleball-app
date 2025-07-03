import * as React from 'react';
import Svg, { Rect, Path, SvgProps } from 'react-native-svg';

interface ArrowCircleLeftProps extends SvgProps {
  RectStroke?: string;
  pathFill?: string;
}

function ArrowCircleLeft({
  RectStroke = '#D9F518',
  pathFill = '#FFFFFF',
  ...props
}: ArrowCircleLeftProps) {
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
        d="M12.4108 18.5905C12.0852 18.265 12.0852 17.7363 12.4108 17.4108L16.5774 13.2441C16.903 12.9186 17.4316 12.9186 17.7571 13.2441C18.0826 13.5697 18.0826 14.0983 17.7571 14.4238L15.0097 17.1686H22.9993C23.4602 17.1686 23.8326 17.541 23.8326 18.002C23.8326 18.4629 23.4602 18.8353 22.9993 18.8353H15.0123L17.7545 21.5801C18.08 21.9056 18.08 22.4342 17.7545 22.7598C17.429 23.0853 16.9003 23.0853 16.5748 22.7598L12.4082 18.5931L12.4108 18.5905Z"
        fill={pathFill}
      />
    </Svg>
  );
}
export default ArrowCircleLeft;
