import * as React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

function PlaceMarker(props) {
  return (
    <Svg
      width="60"
      height="74"
      viewBox="0 0 60 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M30.0006 9.4667C17.0695 9.61541 8.90397 20.1907 10.1917 32.3715C11.3104 42.9198 19.6111 49 30.0006 49.3481C40.3866 49 48.6907 42.9198 49.8061 32.3715C51.0971 20.1874 42.9316 9.61541 30.0006 9.4667Z"
        fill="#572BD6"
      />
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M30.0003 58.8251C14.842 58.4871 1.79602 48.7973 0.180489 33.1489C-1.69867 14.9319 11.3 0.216306 29.6454 0H30.0003H30.3552C48.7006 0.216306 61.6959 14.9319 59.8201 33.1489C58.627 44.6942 51.2118 52.9983 41.3158 56.6924L40.0788 74.0037L31.653 58.7473C31.1055 58.7845 30.5546 58.8082 29.9969 58.8217M44.1007 15.307C36.3137 7.51663 23.6835 7.51663 15.8965 15.307C8.10945 23.094 8.10945 35.7209 15.8965 43.5113C23.6835 51.2983 36.3137 51.2983 44.1007 43.5113C51.8844 35.7209 51.8844 23.094 44.1007 15.307Z"
        fill="#572BD6"
      />
      <Circle cx="30.0004" cy="29.4" r="24.6" fill="#572BD6" />
      <Rect
        x="15.6545"
        y="18.9042"
        width="28.6917"
        height="20.1917"
        rx="2.0625"
        stroke="white"
        stroke-width="2.475"
        stroke-linejoin="round"
      />
      <Path
        d="M30 17.6667L30 40.3333"
        stroke="white"
        stroke-width="2.475"
        stroke-linecap="round"
      />
      <Path
        d="M39.916 23.3333L39.916 34.6667"
        stroke="white"
        stroke-width="2.475"
      />
      <Path
        d="M20.084 23.3333L20.084 34.6667"
        stroke="white"
        stroke-width="2.475"
      />
      <Path
        d="M44.167 34.6667L15.8337 34.6667"
        stroke="white"
        stroke-width="2.475"
      />
      <Path
        d="M44.167 23.3333L15.8337 23.3333"
        stroke="white"
        stroke-width="2.475"
      />
    </Svg>
  );
}

export default PlaceMarker;
