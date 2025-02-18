import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';
const ProfileEdit = props => (
  <Svg
    width={props.size ?? 28}
    height={props.size ?? 28}
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <G id="pen-edit">
      <Path
        id="Primary"
        d="M17.8204 5.52441L16.0874 7.25749L20.7423 11.9124L22.4754 10.1794C23.3706 9.28418 23.3706 7.83398 22.4754 6.9388L21.0646 5.52441C20.1694 4.62923 18.7192 4.62923 17.824 5.52441H17.8204ZM15.2781 8.06673L6.93143 16.417C6.55904 16.7894 6.2869 17.2513 6.13651 17.7562L4.86893 22.0638C4.77941 22.3682 4.86177 22.694 5.08378 22.916C5.30578 23.138 5.63163 23.2204 5.93241 23.1344L10.24 21.8669C10.7449 21.7165 11.2068 21.4443 11.5792 21.0719L19.9331 12.7217L15.2781 8.06673Z"
        fill={props?.color ?? '#2C2934'}
      />
    </G>
  </Svg>
);
export default ProfileEdit;
