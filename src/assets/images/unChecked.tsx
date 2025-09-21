import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

export const UnCheckedIcon = (props: SvgProps) => {
  return (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
      <Rect x="0.5" y="0.5" width="19" height="19" rx="3.5" stroke="#D5D7DA" />
    </Svg>
  );
};
