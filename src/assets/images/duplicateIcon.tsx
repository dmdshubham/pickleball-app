import Svg, { SvgProps, Path, G, Defs, Rect, ClipPath } from 'react-native-svg';

interface IconProps extends SvgProps {
  color?: string;
}
export const DuplicateIcon = ({ color = '#D9F518', ...props }: IconProps) => {
  return (
    <Svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <G clip-path="url(#clip0_1172_18558)">
        <Path
          d="M9 14H2V7H4V5H2C0.896875 5 0 5.89687 0 7V14C0 15.1031 0.896875 16 2 16H9C10.1031 16 11 15.1031 11 14V12H9V14ZM7 11H14C15.1031 11 16 10.1031 16 9V2C16 0.896875 15.1031 0 14 0H7C5.89687 0 5 0.896875 5 2V9C5 10.1031 5.89687 11 7 11Z"
          fill={color}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_1172_18558">
          <Rect width="16" height="16" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};
