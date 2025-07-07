import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { Path, G } from 'react-native-svg';

function SelectedYellowRadio(props) {
  return (
    <Svg
      width="21"
      height="20"
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Path
        d="M6.74935 10.0003L9.24935 12.5003L14.2493 7.50033M18.8327 10.0003C18.8327 14.6027 15.1017 18.3337 10.4993 18.3337C5.89698 18.3337 2.16602 14.6027 2.16602 10.0003C2.16602 5.39795 5.89698 1.66699 10.4993 1.66699C15.1017 1.66699 18.8327 5.39795 18.8327 10.0003Z"
        stroke={props?.color ?? '#D9F518'}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </Svg>
  );
}

export default SelectedYellowRadio;
