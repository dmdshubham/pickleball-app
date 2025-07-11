import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';
const ProfileEdit = (props: SvgProps) => {
  const { color = Color.arcticLime } = props;
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none">
      <Path
        d="M14.0566 4.21973L12.6702 5.60618L16.3941 9.33014L17.7806 7.94369C18.4967 7.22754 18.4967 6.06738 17.7806 5.35124L16.6519 4.21973C15.9358 3.50358 14.7756 3.50358 14.0595 4.21973H14.0566ZM12.0228 6.25358L5.34544 12.9338C5.04752 13.2317 4.82981 13.6012 4.7095 14.0051L3.69544 17.4512C3.62382 17.6947 3.68971 17.9554 3.86731 18.133C4.04492 18.3106 4.3056 18.3765 4.54622 18.3077L7.99231 17.2937C8.39622 17.1734 8.76575 16.9557 9.06367 16.6577L15.7467 9.97754L12.0228 6.25358Z"
        fill={color ? color : '#EEEAFB'}
      />
    </Svg>
  );
};
export default ProfileEdit;
