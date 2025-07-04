import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

interface DetailsIconProps extends SvgProps {
  rectFill?: string;
  pathStroke?: string;
}

export const DetailsIcon = ({
  rectFill = '#D9F518',
  pathStroke = '#15121E',
  ...props
}: DetailsIconProps) => {
  return (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none" {...props}>
      <Rect width="32" height="32" rx="16" fill={rectFill} />
      <Path
        d="M17.3333 15.3333H13.3333M14.6667 18H13.3333M18.6667 12.6667H13.3333M21.3333 12.5333V19.4667C21.3333 20.5868 21.3333 21.1468 21.1154 21.5746C20.9236 21.951 20.6176 22.2569 20.2413 22.4487C19.8135 22.6667 19.2534 22.6667 18.1333 22.6667H13.8667C12.7466 22.6667 12.1865 22.6667 11.7587 22.4487C11.3824 22.2569 11.0764 21.951 10.8847 21.5746C10.6667 21.1468 10.6667 20.5868 10.6667 19.4667V12.5333C10.6667 11.4132 10.6667 10.8532 10.8847 10.4253C11.0764 10.049 11.3824 9.74306 11.7587 9.55132C12.1865 9.33333 12.7466 9.33333 13.8667 9.33333H18.1333C19.2534 9.33333 19.8135 9.33333 20.2413 9.55132C20.6176 9.74306 20.9236 10.049 21.1154 10.4253C21.3333 10.8532 21.3333 11.4132 21.3333 12.5333Z"
        stroke={pathStroke}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
};
