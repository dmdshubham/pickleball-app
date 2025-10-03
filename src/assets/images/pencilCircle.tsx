import Svg, { Rect, Path, SvgProps } from 'react-native-svg';
interface PencilCircleIconProps extends SvgProps {
  rectFill?: string;
  pathFill?: string;
}

export const PencilCircleIcon = ({
  rectFill = '#5925DC',
  pathFill = '#FFFFFF',
  ...props
}: PencilCircleIconProps) => {
  return (
    <Svg width="28" height="28" viewBox="0 0 28 28" fill="none" {...props}>
      <Rect width="28" height="28" rx="14" fill={rectFill} />
      <Path
        d="M16.5006 8.45215L15.3662 9.58652L18.4131 12.6334L19.5475 11.499C20.1334 10.9131 20.1334 9.96387 19.5475 9.37793L18.6241 8.45215C18.0381 7.86621 17.0889 7.86621 16.503 8.45215H16.5006ZM14.8366 10.1162L9.37328 15.5818C9.12953 15.8256 8.9514 16.1279 8.85296 16.4584L8.02328 19.2779C7.96468 19.4771 8.01859 19.6904 8.1639 19.8357C8.30921 19.9811 8.52249 20.035 8.71937 19.9787L11.5389 19.149C11.8694 19.0506 12.1717 18.8725 12.4155 18.6287L17.8834 13.1631L14.8366 10.1162Z"
        fill={pathFill}
      />
    </Svg>
  );
};
