import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';

function CheckIn(props) {
  const { color = Color.white } = props;
  return (
    <Svg
      width="21"
      height="20"
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M5.5 14.1669C5.5 14.4596 5.5 14.606 5.51306 14.7332C5.62146 15.7897 6.3855 16.6624 7.41838 16.9095C7.54279 16.9392 7.68792 16.9586 7.97807 16.9973L13.4713 17.7297C15.035 17.9382 15.8169 18.0424 16.4237 17.8012C16.9565 17.5893 17.4002 17.2008 17.6806 16.7007C18 16.1311 18 15.3423 18 13.7648V6.23559C18 4.65806 18 3.86929 17.6806 3.29968C17.4002 2.79959 16.9565 2.41106 16.4237 2.19922C15.8169 1.95794 15.035 2.06219 13.4713 2.27068L7.97807 3.00312C7.68788 3.04181 7.54279 3.06115 7.41838 3.09091C6.3855 3.33799 5.62145 4.21067 5.51306 5.26714C5.5 5.3944 5.5 5.54077 5.5 5.83352M10.5 6.66686L13.8333 10.0002M13.8333 10.0002L10.5 13.3335M13.8333 10.0002H3"
        stroke={color}
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default CheckIn;
