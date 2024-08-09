import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';

function PauseIcon(props) {
  return (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <G id="pause">
        <Path id="Primary" d="M6.5 4C5.67188 4 5 4.67188 5 5.5V14.5C5 15.3281 5.67188 16 6.5 16H7.5C8.32812 16 9 15.3281 9 14.5V5.5C9 4.67188 8.32812 4 7.5 4H6.5ZM12.5 4C11.6719 4 11 4.67188 11 5.5V14.5C11 15.3281 11.6719 16 12.5 16H13.5C14.3281 16 15 15.3281 15 14.5V5.5C15 4.67188 14.3281 4 13.5 4H12.5Z" fill="white"/>
      </G>
    </Svg>
  );
}

export default PauseIcon;

