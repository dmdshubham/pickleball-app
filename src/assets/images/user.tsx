import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath, SvgProps } from 'react-native-svg';
interface IconProps extends SvgProps {
  height?: number;
  width?: number;
  color?: string;
}

const User: React.FC<IconProps> = ({
  height = 14,
  width = 16,
  color = Color.greyDark,
  ...props
}) => (
  <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M12 12a4 4 0 100-8 4 4 0 000 8zm-1.428 1.5A5.57 5.57 0 005 19.072c0 .512.416.928.928.928h12.144a.928.928 0 00.928-.928 5.57 5.57 0 00-5.572-5.572h-2.856z"
        fill="#5925DC"
      />
    </Svg>
);
export default User;
