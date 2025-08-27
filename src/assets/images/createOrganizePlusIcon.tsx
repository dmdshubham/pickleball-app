import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

export const CreateOrganizePLusIcon = (props: SvgProps) => {
  return (
    <Svg width="28" height="28" viewBox="0 0 28 28" fill="none" {...props}>
      <Rect width="28" height="28" rx="14" fill="#5925DC" />
      <Path
        d="M14 8.75V19.25M8.75 14H19.25"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
