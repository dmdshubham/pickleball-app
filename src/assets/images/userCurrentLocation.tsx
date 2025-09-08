import * as React from 'react';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Ellipse,
  Mask,
  Path,
  Rect,
  Image as SvgImage,
} from 'react-native-svg';
import { Marker } from 'react-native-maps';
import { CHAT_USER_DEFAULT_PIC } from '.';

interface UserCurrentLocationProps {
  userProfilePicUri: string;
  coordinate: object;
}

const UserCurrentLocation = ({
  userProfilePicUri,
  coordinate,
}: UserCurrentLocationProps) => {
  const profilePicUri = userProfilePicUri
    ? { uri: userProfilePicUri }
    : CHAT_USER_DEFAULT_PIC;
  return (
    <Svg
      width="45"
      height="74"
      viewBox="0 0 45 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Defs>
        <ClipPath id="markerClip">
          <Circle cx="22.5" cy="22.5" r="19.5" />
        </ClipPath>
      </Defs>

      {/* Shadow Ellipses */}
      <Ellipse
        cx="22.5"
        cy="71"
        rx="9.5"
        ry="3"
        fill="black"
        fillOpacity="0.2"
      />
      <Ellipse
        cx="22.5"
        cy="71"
        rx="4.5"
        ry="1"
        fill="black"
        fillOpacity="0.1"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M45 23.6842C45 29.035 43.3143 33.9713 40.4715 37.9369C39.3951 39.5132 37.8666 41.1911 36.162 43.0623C30.7022 49.0558 23.4364 57.0319 23.4364 70V70.0636C23.4364 70.5808 23.0172 71 22.5 71C21.9828 71 21.5636 70.5808 21.5636 70.0636V70C21.5636 57.0319 14.2978 49.0558 8.83798 43.0623C7.13344 41.1911 5.60494 39.5132 4.52852 37.9369C1.68567 33.9713 0 29.035 0 23.6842C0 10.6038 10.0736 0 22.5 0C34.9264 0 45 10.6038 45 23.6842Z"
        fill="#FFF"
      />
      <Circle cx="22.5" cy="22.5" r="19.5" fill="#4329A1" />
      <SvgImage
        href={profilePicUri}
        width="39"
        height="39"
        x="3"
        y="3"
        clipPath="url(#markerClip)"
        preserveAspectRatio="xMidYMid slice"
      />
    </Svg>
  );
};

export default UserCurrentLocation;
