import Svg, { Circle, Path, SvgProps } from 'react-native-svg';

export const ToastErrorIcon = (props: SvgProps) => {
  return (
    <Svg
      width="2"
      height="2"
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <Circle cx="12" cy="12" r="10" stroke="#ff4d4d" stroke-width="2" />
      <Path
        d="M14.5 9.50002L9.5 14.5M9.49998 9.5L14.5 14.5"
        stroke="#ff4d4d"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </Svg>
  );
};
