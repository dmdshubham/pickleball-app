import * as React from 'react';
import Svg, { Path, Ellipse, Rect } from 'react-native-svg';

function NoPendingGames(props) {
  return (
    <Svg
      width="138"
      height="105"
      viewBox="0 0 138 105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Path
        d="M78.5837 25.375H59.276C46.2285 25.375 35.6282 35.9438 35.6282 49.179V51.8559C35.6282 57.7826 37.764 63.2024 41.2757 67.3827L35.6453 79.625L49.4321 73.5907C52.4271 74.9864 55.7608 75.719 59.2726 75.719H78.5803C91.6278 75.719 102.372 65.0912 102.372 51.8559V49.179C102.372 35.9438 91.6278 25.375 78.5803 25.375H78.5837Z"
        stroke="#A4A7AE"
        strokeWidth="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Ellipse
        cx="58.4325"
        cy="51.4209"
        rx="2.78098"
        ry="2.77083"
        fill="#A4A7AE"
      />
      <Ellipse
        cx="68.4438"
        cy="51.4208"
        rx="2.78098"
        ry="2.77083"
        fill="#A4A7AE"
      />
      <Ellipse
        cx="78.4553"
        cy="51.4208"
        rx="2.78098"
        ry="2.77083"
        fill="#A4A7AE"
      />
    </Svg>
  );
}

export default NoPendingGames;
