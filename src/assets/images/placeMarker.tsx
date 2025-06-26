import * as React from 'react';
import Svg, { Path, Circle, Rect, Ellipse } from 'react-native-svg';

function PlaceMarker(props) {
  return (
    <Svg
      width="45"
      height="74"
      viewBox="0 0 45 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Ellipse
        cx="22.5"
        cy="71"
        rx="9.5"
        ry="3"
        fill="black"
        fill-opacity="0.2"
      />
      <Ellipse
        cx="22.5"
        cy="71"
        rx="4.5"
        ry="1"
        fill="black"
        fill-opacity="0.1"
      />
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M45 23.6842C45 29.035 43.3143 33.9713 40.4715 37.9369C39.3951 39.5132 37.8666 41.1911 36.162 43.0623C30.7022 49.0558 23.4364 57.0319 23.4364 70V70.0636C23.4364 70.5808 23.0172 71 22.5 71C21.9828 71 21.5636 70.5808 21.5636 70.0636V70C21.5636 57.0319 14.2978 49.0558 8.83798 43.0623C7.13344 41.1911 5.60494 39.5132 4.52852 37.9369C1.68567 33.9713 0 29.035 0 23.6842C0 10.6038 10.0736 0 22.5 0C34.9264 0 45 10.6038 45 23.6842Z"
        fill="#572BD6"
      />
      <Circle cx="22.5" cy="22.5" r="19.5" fill="#4329A1" />
      <Rect
        x="12"
        y="15"
        width="22"
        height="16"
        rx="2.3"
        stroke="white"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <Path
        d="M23 13L23 33"
        stroke="white"
        stroke-width="2"
        stroke-linecap="round"
      />
      <Path d="M27 15.0972V30.8277" stroke="white" stroke-width="2" />
      <Path d="M19 15.0972L19 30.8277" stroke="white" stroke-width="2" />
      <Path d="M34 23H27" stroke="white" stroke-width="2" />
      <Path d="M20 23H13" stroke="white" stroke-width="2" />
    </Svg>
  );
}

export default PlaceMarker;
