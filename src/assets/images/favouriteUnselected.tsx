import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

function FavouriteUnselected(props) {
  const color = props?.color ?? Color.white;

  return (
    <Svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="15.25"
        stroke={color}
        stroke-width="1.5"
      />
      <Path
        d="M10.8929 17.1589L15.0757 21.064C15.2493 21.226 15.4785 21.3163 15.7169 21.3163C15.9554 21.3163 16.1845 21.226 16.3581 21.064L20.541 17.1589C21.2447 16.5038 21.6429 15.5848 21.6429 14.6242V14.4899C21.6429 12.8719 20.4739 11.4922 18.879 11.226C17.8234 11.0501 16.7493 11.395 15.9947 12.1496L15.7169 12.4274L15.4392 12.1496C14.6845 11.395 13.6105 11.0501 12.5549 11.226C10.96 11.4922 9.79102 12.8719 9.79102 14.4899V14.6242C9.79102 15.5848 10.1892 16.5038 10.8929 17.1589Z"
        fill={color}
      />
    </Svg>
  );
}

export default FavouriteUnselected;
