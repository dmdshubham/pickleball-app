import * as React from 'react';
import Svg, { Path, G } from 'react-native-svg';

function RightArrow(props) {
  return (
    <Svg
      width={props.size ?? '20'}
      height={props.size ?? '20'}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G id="chevron-right">
        <Path
          id="Icon"
          d="M7.5 15L12.5 10L7.5 5"
          stroke={props.color ?? '#D9F518'}
          stroke-width="1.66667"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </G>
    </Svg>
  );
}

export default RightArrow;
