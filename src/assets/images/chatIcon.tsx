import { useTheme } from '@styles/theme/ThemeProvider';
import * as React from 'react';
import Svg, { Path, SvgProps, Rect } from 'react-native-svg';

function ChatIcon(props: SvgProps) {
  const { theme } = useTheme();
  return (
    <Svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      x="http://www.w3.org/2000/svg"
      {...props}>
      <Rect width={28} height={28} rx={14} fill={theme.colors.primary} />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17.862 18.534a3.111 3.111 0 003.112-3.112V10.89a3.111 3.111 0 00-3.112-3.111H10.11a3.111 3.111 0 00-3.111 3.11v4.534a3.111 3.111 0 003.06 3.111v2.69l2.633-2.69h5.171z"
        fill={theme.colors.textInActive}
      />
    </Svg>
  );
}

export default ChatIcon;
