import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const LimeGreenCrossIcon = props => {
  const { color = Color.arcticLime } = props;

  return (
    <Svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M17 7L7 17M7 7L17 17"
        stroke={color}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
};
export default LimeGreenCrossIcon;
