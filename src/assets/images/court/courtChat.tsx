import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path, Rect, SvgProps } from 'react-native-svg';

interface IconProps extends SvgProps {
  height?: number;
  width?: number;
  color?: string;
}
const CourtChat: React.FC<IconProps> = ({
  color = Color.greyDark,
  ...props
}) => (
  <Svg
    width="27"
    height="24"
    viewBox="0 0 27 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M20.0483 18.2884C22.2574 18.2884 24.0483 16.4975 24.0483 14.2884V6.78564C24.0483 4.57651 22.2574 2.78564 20.0483 2.78564H6.83398C4.62485 2.78564 2.83398 4.57651 2.83398 6.78564V14.2884C2.83398 16.4975 4.62484 18.2884 6.83398 18.2884H7.29915C7.9875 18.2884 8.54552 18.8464 8.54552 19.5348C8.54552 20.6192 9.83468 21.1863 10.6341 20.4535L12.3458 18.8845C12.7641 18.5011 13.3108 18.2884 13.8782 18.2884H20.0483Z"
      fill={color}
    />
    <Path
      d="M8.33357 21.9663C8.33357 22.4173 8.88378 22.6378 9.19524 22.3115L12.9095 18.4203C12.9983 18.3273 13.0479 18.2037 13.0479 18.0751V14.2856C13.0479 14.0095 12.824 13.7856 12.5479 13.7856H8.83357C8.55742 13.7856 8.33357 14.0095 8.33357 14.2856V21.9663Z"
      fill={color}
    />
  </Svg>
);

export default CourtChat;
