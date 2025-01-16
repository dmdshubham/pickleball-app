import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

function PlayerDragIcon(props) {
  return (
    <Svg
      width="11"
      height="28"
      viewBox="0 0 11 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Rect width="4" height="4" rx="2" fill="#7F7D84" />
      <Rect x="7" width="4" height="4" rx="2" fill="#7F7D84" />
      <Rect y="8" width="4" height="4" rx="2" fill="#7F7D84" />
      <Rect x="7" y="8" width="4" height="4" rx="2" fill="#7F7D84" />
      <Rect y="16" width="4" height="4" rx="2" fill="#7F7D84" />
      <Rect x="7" y="16" width="4" height="4" rx="2" fill="#7F7D84" />
      <Rect y="24" width="4" height="4" rx="2" fill="#7F7D84" />
      <Rect x="7" y="24" width="4" height="4" rx="2" fill="#7F7D84" />
    </Svg>
  );
}

export default PlayerDragIcon;
