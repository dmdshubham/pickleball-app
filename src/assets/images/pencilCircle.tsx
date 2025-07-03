import Svg, { Rect, Path, G, Defs, ClipPath, SvgProps } from 'react-native-svg';
interface PencilCircleIconProps extends SvgProps {
  rectFill?: string;
  pathStroke?: string;
}

export const PencilCircleIcon = ({
  rectFill = '#D9F518',
  pathStroke = '#15121E',
  ...props
}: PencilCircleIconProps) => {
  return (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none" {...props}>
      <Rect width="32" height="32" rx="16" fill={rectFill} />
      <G clip-path="url(#clip0_9661_64377)">
        <Path
          d="M19.9999 14.6667L17.3332 12M9.6665 22.3334L11.9227 22.0827C12.1984 22.0521 12.3362 22.0367 12.4651 21.995C12.5794 21.958 12.6881 21.9058 12.7884 21.8396C12.9015 21.7651 12.9995 21.667 13.1957 21.4709L21.9999 12.6667C22.7362 11.9303 22.7362 10.7364 21.9999 10C21.2635 9.26366 20.0696 9.26366 19.3332 10L10.529 18.8042C10.3329 19.0003 10.2348 19.0984 10.1603 19.2114C10.0941 19.3117 10.0418 19.4205 10.0048 19.5348C9.96314 19.6636 9.94783 19.8015 9.9172 20.0771L9.6665 22.3334Z"
          stroke={pathStroke}
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_9661_64377">
          <Rect
            width="16"
            height="16"
            fill="white"
            transform="translate(8 8)"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
};
