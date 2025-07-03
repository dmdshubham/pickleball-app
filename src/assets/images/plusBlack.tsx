import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function PlusBlack(props) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M11.25 5a.832.832 0 10-1.667 0v3.75h-3.75a.832.832 0 100 1.667h3.75v3.75a.832.832 0 101.667 0v-3.75H15a.832.832 0 100-1.667h-3.75V5z"
        fill={props.color ?? "#000"}
      />
    </Svg>
  );
}

export default PlusBlack;
