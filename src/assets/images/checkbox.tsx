import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

export const CheckboxIcon = (props: SvgProps) => {
  return (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
      <Rect x="0.5" y="0.5" width="19" height="19" rx="3.5" fill="#5925DC" />
      <Rect x="0.5" y="0.5" width="19" height="19" rx="3.5" stroke="#572BD6" />
      <Path
        d="M15.999 5.6665L7.74902 13.6665L3.99902 10.0301"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
