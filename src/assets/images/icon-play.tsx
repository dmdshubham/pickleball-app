import * as React from 'react';
import Svg, { G, Path } from 'react-native-svg';

function PlayIcon(props) {
  return (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <G id="icon-play">
        <Path id="Primary" d="M7.90104 4.18901C7.51562 3.9453 7.03125 3.93727 6.63802 4.16491C6.24479 4.39255 6 4.82104 6 5.28703V14.7139C6 15.1799 6.24479 15.6084 6.63802 15.8361C7.03125 16.0637 7.51562 16.053 7.90104 15.812L15.401 11.0985C15.7734 10.8655 16 10.4504 16 10.0005C16 9.55056 15.7734 9.13814 15.401 8.90246L7.90104 4.18901Z" fill="white"/>
      </G>
    </Svg>
  );
}

export default PlayIcon;

