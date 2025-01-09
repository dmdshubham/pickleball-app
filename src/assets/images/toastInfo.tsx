import Svg, { SvgProps, Circle, Path } from 'react-native-svg';
export const ToastInfoIcon = (props: SvgProps) => {
  return (
    <Svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <Circle cx="12" cy="12" r="10" stroke="#81E1FF" stroke-width="3" />
      <Path
        d="M12 17V11"
        stroke="#81E1FF"
        stroke-width="3"
        stroke-linecap="round"
      />
      <Circle
        cx="1"
        cy="1"
        r="1"
        transform="matrix(1 0 0 -1 11 9)"
        fill="#81E1FF"
      />
    </Svg>
  );
};
