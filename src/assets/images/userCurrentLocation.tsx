import * as React from 'react';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Path,
  Image as SvgImage,
} from 'react-native-svg';
import { Marker } from 'react-native-maps';

interface UserCurrentLocationProps {
  userProfilePicUri: string;
  coordinate: object;
}

const UserCurrentLocation = ({
  userProfilePicUri,
  coordinate,
}: UserCurrentLocationProps) => {
  return (
    // <Marker coordinate={coordinate}>
    <Svg
      height="74"
      width="60"
      viewBox="0 0 60 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Defs>
        <ClipPath id="clip">
          <Circle cx="30" cy="30" r="23" />
        </ClipPath>
      </Defs>

      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M30.0001 9.4668C17.069 9.61551 8.90348 20.1908 10.1912 32.3716C11.3099 42.9199 19.6106 49.0001 30.0001 49.3482C40.3861 49.0001 48.6903 42.9199 49.8056 32.3716C51.0967 20.1875 42.9311 9.61551 30.0001 9.4668Z"
        fill="white"
      />
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M30.0003 58.8251C14.842 58.4871 1.79602 48.7973 0.180489 33.1489C-1.69867 14.9319 11.3 0.216306 29.6454 0H30.0003H30.3552C48.7006 0.216306 61.6959 14.9319 59.8201 33.1489C58.627 44.6942 51.2118 52.9983 41.3158 56.6924L40.0788 74.0037L31.653 58.7473C31.1055 58.7845 30.5546 58.8082 29.9969 58.8217M44.1007 15.307C36.3137 7.51663 23.6835 7.51663 15.8965 15.307C8.10945 23.094 8.10945 35.7209 15.8965 43.5113C23.6835 51.2983 36.3137 51.2983 44.1007 43.5113C51.8844 35.7209 51.8844 23.094 44.1007 15.307Z"
        fill="#D9F518"
      />
      <Circle cx="30" cy="30" r="24.6" fill="#D9F518" />
      <Path
        d="M31.2221 41.9402C33.8673 38.6299 39.9001 30.6068 39.9001 26.1002C39.9001 20.6346 35.4657 16.2002 30.0001 16.2002C24.5345 16.2002 20.1001 20.6346 20.1001 26.1002C20.1001 30.6068 26.1329 38.6299 28.7781 41.9402C29.4123 42.7291 30.5879 42.7291 31.2221 41.9402ZM30.0001 22.8002C30.8753 22.8002 31.7147 23.1479 32.3336 23.7667C32.9524 24.3856 33.3001 25.225 33.3001 26.1002C33.3001 26.9754 32.9524 27.8148 32.3336 28.4336C31.7147 29.0525 30.8753 29.4002 30.0001 29.4002C29.1249 29.4002 28.2855 29.0525 27.6666 28.4336C27.0478 27.8148 26.7001 26.9754 26.7001 26.1002C26.7001 25.225 27.0478 24.3856 27.6666 23.7667C28.2855 23.1479 29.1249 22.8002 30.0001 22.8002Z"
        fill="#572BD6"
      />
      {/* Display user profile image */}
      <SvgImage
        href={{ uri: userProfilePicUri }}
        width="46"
        height="46"
        x="7"
        y="7"
        clipPath="url(#clip)"
        preserveAspectRatio="xMidYMid slice"
      />
    </Svg>
    // </Marker>
  );
};

export default UserCurrentLocation;
