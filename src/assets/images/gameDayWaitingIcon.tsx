import Svg, { Path, Circle } from 'react-native-svg';

export const GameDayWaitingIcon = () => {
  return (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M17.0705 2.92951C13.1645 -0.976504 6.8301 -0.976504 2.92951 2.92951C-0.976504 6.83553 -0.976504 13.1645 2.92951 17.0705C6.83553 20.9765 13.1699 20.9765 17.0705 17.0705C20.9765 13.1645 20.9765 6.8301 17.0705 2.92951Z"
        fill="#FF8A00"
      />
      <Circle cx="10" cy="10" r="6" stroke="black" stroke-width="2" />
      <Path
        d="M13 10.5L10 10.5L10 8.5"
        stroke="black"
        stroke-width="2"
        stroke-linecap="round"
      />
    </Svg>
  );
};
