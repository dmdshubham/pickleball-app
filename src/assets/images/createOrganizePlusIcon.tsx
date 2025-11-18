import Svg, { Path, Rect, SvgProps } from 'react-native-svg';
interface CreateOrganizePLusIconProps extends SvgProps {
  rectFill: string;
  pathStroke: string;
}

export const CreateOrganizePLusIcon = ({
  rectFill = '#5925DC',
  pathStroke = '#FFFFFF',
  ...props
}: CreateOrganizePLusIconProps) => {
  return (
    <Svg width="28" height="28" viewBox="0 0 28 28" fill="none" {...props}>
      <Rect width="28" height="28" rx="14" fill={rectFill} />
      <Path
        d="M14 8.75V19.25M8.75 14H19.25"
        stroke={pathStroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
