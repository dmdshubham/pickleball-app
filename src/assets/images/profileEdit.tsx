import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';
const ProfileEdit = props => {
  const { color = Color.arcticLime } = props;
  return (
    <Svg
      width="21"
      height="20"
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Path
        d="M15.4999 8.33334L12.1666 5M2.58325 17.9167L5.40356 17.6033C5.74813 17.565 5.92042 17.5459 6.08146 17.4937C6.22433 17.4475 6.36029 17.3821 6.48566 17.2995C6.62696 17.2063 6.74954 17.0837 6.99469 16.8386L17.9999 5.83334C18.9204 4.91286 18.9204 3.42048 17.9999 2.5C17.0795 1.57953 15.5871 1.57953 14.6666 2.5L3.66136 13.5052C3.41621 13.7504 3.29363 13.873 3.20045 14.0143C3.11778 14.1396 3.05243 14.2756 3.00618 14.4185C2.95405 14.5795 2.93491 14.7518 2.89662 15.0964L2.58325 17.9167Z"
        stroke={color}
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
export default ProfileEdit;
